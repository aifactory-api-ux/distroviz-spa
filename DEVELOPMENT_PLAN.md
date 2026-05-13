# MASTER DEVELOPMENT PLAN

> Fuente de verdad única. Los nombres de clases, fields, rutas y variables
> definidos en §1 son los ÚNICOS válidos — el coder no puede inventar nombres.

> ⚠️ **ORDEN DE IMPLEMENTACIÓN GLOBAL — NO NEGOCIABLE:**
> 1. Implementa **TODOS** los ítems marcados 🔴 TEST (de todos los waves) antes de escribir cualquier ítem 🟢 PROD.
> 2. Una vez escritos todos los tests, implementa los ítems 🟢 PROD.
> 3. Si no hay ítems 🔴 TEST, implementa los 🟢 PROD directamente.
> Razón: el código de producción debe ser escrito sabiendo qué contratos deben satisfacer los tests.

---

# §1 Contratos Globales

## §1.1 Especificación Técnica — Stack, Modelos, Estructura, Env Vars

# SPEC.md

## 1. TECHNOLOGY STACK

- **Backend**
  - Node.js v20.x
  - Express v4.18.x
  - TypeScript v5.x
  - ws (WebSocket) v8.x
  - PostgreSQL v15.x
  - Redis v7.x
  - Docker 24.x
  - Kubernetes 1.28+
- **Frontend**
  - React v18.x
  - Vite v4.x
  - TypeScript v5.x
  - D3.js v7.x
  - Recharts v2.x
  - Lucide React v0.263.x
- **Infrastructure**
  - Docker Compose v2.x
  - Kubernetes manifests (YAML)
- **Other**
  - dotenv v16.x
  - ESLint, Prettier

---

## 2. DATA CONTRACTS

### TypeScript Interfaces (frontend/src/types/)

```typescript
// Order status enum
export type OrderStatus = 'delivered' | 'in_transit' | 'pending' | 'cancelled';

// Order model
export interface Order {
  id: number;
  plant: string;
  destination_center: string;
  quantity: number;
  status: OrderStatus;
  dispatch_date: string; // ISO 8601 date
  delivery_date?: string | null; // ISO 8601 date or null
  created_at: string; // ISO 8601 datetime
  updated_at: string; // ISO 8601 datetime
}

// Order creation DTO
export interface OrderCreate {
  plant: string;
  destination_center: string;
  quantity: number;
  status: OrderStatus;
  dispatch_date: string; // ISO 8601 date
  delivery_date?: string | null;
}

// Plant model
export interface Plant {
  id: number;
  name: string;
}

// Distribution Center model
export interface DistributionCenter {
  id: number;
  name: string;
  plant: string;
}

// KPI metrics
export interface KpiMetrics {
  dispatched_units: number;
  completed_orders: number;
  avg_lead_time_days: number;
  fulfillment_rate: number; // percentage 0-100
  dispatched_units_delta: number; // percentage change
  completed_orders_delta: number; // absolute change
  avg_lead_time_delta: number; // percentage change
  fulfillment_rate_delta: number; // absolute change
}

// Trend chart data point
export interface TrendDataPoint {
  month: string; // e.g. "2024-01"
  units: number;
}

// Plant chart data point
export interface PlantVolumeData {
  plant: string;
  units: number;
}

// API error
export interface ApiError {
  detail: string;
}
```

---

## 3. API ENDPOINTS

### Orders

- **GET /api/orders**
  - Query: `plant?: string`, `status?: OrderStatus`, `page?: number`, `page_size?: number`
  - Response: `{ orders: Order[]; total: number; page: number; page_size: number; }`

- **POST /api/orders**
  - Body: `OrderCreate`
  - Response: `Order`

- **GET /api/orders/:id**
  - Response: `Order`

- **PUT /api/orders/:id**
  - Body: `OrderCreate`
  - Response: `Order`

- **DELETE /api/orders/:id**
  - Response: `{ success: boolean; }`

### Plants

- **GET /api/plants**
  - Response: `{ plants: Plant[]; }`

### Distribution Centers

- **GET /api/distribution-centers**
  - Query: `plant?: string`
  - Response: `{ centers: DistributionCenter[]; }`

### KPIs

- **GET /api/kpis**
  - Query: `plant?: string`, `status?: OrderStatus`
  - Response: `KpiMetrics`

### Trend Chart

- **GET /api/trends**
  - Query: `plant?: string`
  - Response: `{ data: TrendDataPoint[]; }`

### Plant Chart

- **GET /api/plant-volumes**
  - Query: `period?: string` (e.g. "week", "month")
  - Response: `{ data: PlantVolumeData[]; }`

### WebSocket

- **ws://<host>:<port>/ws/orders**
  - Real-time order events: `{ type: 'order_created' | 'order_updated' | 'order_deleted'; order: Order; }`

### Error Response

- Status: 4xx/5xx
- Body: `ApiError`

---

## 4. FILE STRUCTURE

### PORT TABLE

| Service      | Listening Port | Path                     |
|--------------|---------------|--------------------------|
| api-service  | 23001         | backend/api-service/     |
| redis        | 26379         | (container: default 6379)|
| postgres     | 25432         | (container: default 5432)|

### FILE TREE

```
.
├── docker-compose.yml                # Multi-service orchestration (ports: 23001, 25432, 26379)
├── .env.example                      # Template for all required env vars
├── .gitignore                        # Ignore node_modules, build, .env, etc.
├── README.md                         # Project overview, setup, usage
├── run.sh                            # Root-level startup script
├── backend/
│   ├── api-service/
│   │   ├── Dockerfile                # API service Docker build
│   │   ├── src/
│   │   │   ├── index.ts              # Express app entry point (EXPOSE 23001)
│   │   │   ├── app.ts                # Express app instance
│   │   │   ├── routes/
│   │   │   │   ├── orders.ts         # Orders endpoints
│   │   │   │   ├── plants.ts         # Plants endpoints
│   │   │   │   ├── distributionCenters.ts # Distribution centers endpoints
│   │   │   │   ├── kpis.ts           # KPIs endpoints
│   │   │   │   ├── trends.ts         # Trend chart endpoints
│   │   │   │   ├── plantVolumes.ts   # Plant chart endpoints
│   │   │   ├── models/
│   │   │   │   ├── order.ts          # Order model (TypeORM/Prisma/Sequelize)
│   │   │   │   ├── plant.ts          # Plant model
│   │   │   │   ├── distributionCenter.ts # Distribution center model
│   │   │   ├── controllers/
│   │   │   │   ├── ordersController.ts
│   │   │   │   ├── plantsController.ts
│   │   │   │   ├── distributionCentersController.ts
│   │   │   │   ├── kpisController.ts
│   │   │   │   ├── trendsController.ts
│   │   │   │   ├── plantVolumesController.ts
│   │   │   ├── services/
│   │   │   │   ├── orderService.ts
│   │   │   │   ├── plantService.ts
│   │   │   │   ├── distributionCenterService.ts
│   │   │   │   ├── kpiService.ts
│   │   │   │   ├── trendService.ts
│   │   │   │   ├── plantVolumeService.ts
│   │   │   ├── ws/
│   │   │   │   ├── websocketServer.ts # WebSocket server for orders
│   │   │   ├── db/
│   │   │   │   ├── index.ts           # DB connection (Postgres)
│   │   │   │   ├── redis.ts           # Redis connection
│   │   │   ├── utils/
│   │   │   │   ├── errorHandler.ts    # API error handling
│   │   │   │   ├── validation.ts      # Request validation
│   │   │   ├── types/
│   │   │   │   ├── index.d.ts         # Shared TypeScript types
│   │   │   ├── config/
│   │   │   │   ├── env.ts             # Env var loader
│   │   │   ├── middleware/
│   │   │   │   ├── logger.ts          # Request logging
│   │   │   │   ├── errorMiddleware.ts # Error middleware
│   │   │   ├── tests/
│   │   │   │   ├── orders.test.ts
│   │   │   │   ├── kpis.test.ts
│   │   │   │   ├── ...
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   ├── .env.example
│   │   ├── README.md
│   │   ├── start.sh                  # Service startup script
│   ├── shared/
│   │   ├── types/
│   │   │   ├── order.ts
│   │   │   ├── plant.ts
│   │   │   ├── distributionCenter.ts
│   │   │   ├── kpi.ts
│   │   │   ├── trend.ts
│   │   │   ├── plantVolume.ts
│   │   ├── utils/
│   │   │   ├── date.ts
│   │   │   ├── enums.ts
│   │   ├── README.md
├── frontend/
│   ├── Dockerfile                    # Frontend Docker build
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── package.json
│   ├── .env.example
│   ├── README.md
│   ├── public/
│   │   ├── index.html                # HTML entrypoint (entry: /src/main.tsx)
│   │   ├── favicon.svg
│   ├── src/
│   │   ├── main.tsx                  # React entrypoint
│   │   ├── App.tsx                   # SPA root
│   │   ├── index.css                 # Global styles
│   │   ├── styles/
│   │   │   ├── tokens.ts             # Design tokens (verbatim from UI/UX contract)
│   │   ├── types/
│   │   │   ├── index.ts              # All shared types/interfaces
│   │   ├── hooks/
│   │   │   ├── useOrders.ts
│   │   │   ├── usePlants.ts
│   │   │   ├── useDistributionCenters.ts
│   │   │   ├── useKpis.ts
│   │   │   ├── useTrendChart.ts
│   │   │   ├── usePlantChart.ts
│   │   │   ├── useTheme.ts
│   │   │   ├── useToast.ts
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   │   ├── Header.tsx
│   │   │   │   ├── FilterBar.tsx
│   │   │   │   ├── KpiCard.tsx
│   │   │   │   ├── TrendChart.tsx
│   │   │   │   ├── PlantChart.tsx
│   │   │   │   ├── OrdersTable.tsx
│   │   │   │   ├── OrderForm.tsx
│   │   │   │   ├── Toast.tsx
│   │   │   │   ├── ErrorBanner.tsx
│   │   │   │   ├── PrimaryButton.tsx
│   │   │   │   ├── Select.tsx
│   │   │   │   ├── Badge.tsx
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx         # Dashboard principal (única página SPA)
│   │   ├── utils/
│   │   │   ├── api.ts                # API client
│   │   │   ├── format.ts             # Formatting helpers
│   │   │   ├── websocket.ts          # WebSocket client
│   │   ├── tests/
│   │   │   ├── KpiCard.test.tsx
│   │   │   ├── OrdersTable.test.tsx
│   │   │   ├── ...
```

---

## 5. ENVIRONMENT VARIABLES

| Name                        | Type   | Description                                         | Example Value           |
|-----------------------------|--------|-----------------------------------------------------|------------------------|
| NODE_ENV                    | string | Node environment                                    | "development"          |
| PORT                        | number | API service port (must be 23001)                    | 23001                  |
| POSTGRES_HOST               | string | PostgreSQL host                                     | "postgres"             |
| POSTGRES_PORT               | number | PostgreSQL port (must be 5432 in container)         | 5432                   |
| POSTGRES_USER               | string | PostgreSQL username                                 | "distroviz"            |
| POSTGRES_PASSWORD           | string | PostgreSQL password                                 | "distrovizpass"        |
| POSTGRES_DB                 | string | PostgreSQL database name                            | "distroviz"            |
| REDIS_HOST                  | string | Redis host                                          | "redis"                |
| REDIS_PORT                  | number | Redis port (must be 6379 in container)              | 6379                   |
| FRONTEND_URL                | string | Public frontend URL                                 | "http://localhost:3000"|
| BACKEND_URL                 | string | Public backend URL                                  | "http://localhost:23001"|
| JWT_SECRET                  | string | JWT secret for auth (if implemented)                | "supersecret"          |
| LOG_LEVEL                   | string | Logging level                                       | "info"                 |
| VITE_API_URL                | string | Frontend: API base URL                              | "http://localhost:23001"|
| VITE_WS_URL                 | string | Frontend: WebSocket base URL                        | "ws://localhost:23001" |

---

## 6. IMPORT CONTRACTS

### Backend

- `from routes/orders import router as ordersRouter`
- `from routes/plants import router as plantsRouter`
- `from routes/distributionCenters import router as distributionCentersRouter`
- `from routes/kpis import router as kpisRouter`
- `from routes/trends import router as trendsRouter`
- `from routes/plantVolumes import router as plantVolumesRouter`
- `from ws/websocketServer import startWebSocketServer`
- `from db/index import db`
- `from db/redis import redisClient`
- `from models/order import Order`
- `from models/plant import Plant`
- `from models/distributionCenter import DistributionCenter`
- `from services/orderService import getOrders, createOrder, updateOrder, deleteOrder`
- `from services/kpiService import getKpis`
- `from services/trendService import getTrendData`
- `from services/plantVolumeService import getPlantVolumes`
- `from utils/errorHandler import errorHandler`
- `from utils/validation import validateOrder`
- `from config/env import config`
- `from middleware/logger import loggerMiddleware`
- `from middleware/errorMiddleware import errorMiddleware`

### Frontend

- `import { Order, OrderCreate, OrderStatus, Plant, DistributionCenter, KpiMetrics, TrendDataPoint, PlantVolumeData, ApiError } from '../types'`
- `import { useOrders } from '../hooks/useOrders'`
- `import { usePlants } from '../hooks/usePlants'`
- `import { useDistributionCenters } from '../hooks/useDistributionCenters'`
- `import { useKpis } from '../hooks/useKpis'`
- `import { useTrendChart } from '../hooks/useTrendChart'`
- `import { usePlantChart } from '../hooks/usePlantChart'`
- `import { useTheme } from '../hooks/useTheme'`
- `import { useToast } from '../hooks/useToast'`
- `import { tokens } from '../styles/tokens'`
- `import { Header } from '../components/ui/Header'`
- `import { FilterBar } from '../components/ui/FilterBar'`
- `import { KpiCard } from '../components/ui/KpiCard'`
- `import { TrendChart } from '../components/ui/TrendChart'`
- `import { PlantChart } from '../components/ui/PlantChart'`
- `import { OrdersTable } from '../components/ui/OrdersTable'`
- `import { OrderForm } from '../components/ui/OrderForm'`
- `import { Toast } from '../components/ui/Toast'`
- `import { ErrorBanner } from '../components/ui/ErrorBanner'`
- `import { PrimaryButton } from '../components/ui/PrimaryButton'`
- `import { Select } from '../components/ui/Select'`
- `import { Badge } from '../components/ui/Badge'`

---

## 7. FRONTEND STATE & COMPONENT CONTRACTS

### Shared State Primitives

- `useOrders() → { orders, total, loading, error, fetchOrders, createOrder, updateOrder, deleteOrder, page, pageSize, setPage, setFilters, filters }`
- `usePlants() → { plants, loading, error, fetchPlants }`
- `useDistributionCenters(plant?: string) → { centers, loading, error, fetchCenters }`
- `useKpis(filters) → { kpis, loading, error, fetchKpis }`
- `useTrendChart(filters) → { trendData, loading, error, fetchTrendData }`
- `usePlantChart(period, filters) → { plantVolumes, loading, error, fetchPlantVolumes }`
- `useTheme() → { theme, toggleTheme }`
- `useToast() → { toasts, showToast, removeToast }`

### Component Props Interfaces

```typescript
// Header
Header props: {
  title: string; // "DistroViz"
  subtitle: string; // "Dashboard de Distribución"
  onToggleTheme: () => void;
  theme: 'light' | 'dark';
}

// FilterBar
FilterBar props: {
  plants: Plant[];
  selectedPlant: string;
  onPlantChange: (plant: string) => void;
  orderStatus: OrderStatus | '';
  onStatusChange: (status: OrderStatus | '') => void;
}

// KpiCard
KpiCard props: {
  icon: React.ReactNode;
  value: string | number;
  label: string;
  delta?: string;
  loading?: boolean;
}

// TrendChart
TrendChart props: {
  data: TrendDataPoint[];
  loading: boolean;
  delta?: string;
}

// PlantChart
PlantChart props: {
  data: PlantVolumeData[];
  loading: boolean;
}

// OrdersTable
OrdersTable props: {
  orders: Order[];
  loading: boolean;
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  onCreateOrder: () => void;
}

// OrderForm
OrderForm props: {
  plants: Plant[];
  centers: DistributionCenter[];
  onSubmit: (data: OrderCreate) => void;
  loading: boolean;
  error?: string;
  initialValues?: Partial<OrderCreate>;
}

// Toast
Toast props: {
  message: string;
  type: 'success' | 'error' | 'info';
  onClose: () => void;
}

// ErrorBanner
ErrorBanner props: {
  message: string;
  onRetry: () => void;
}

// PrimaryButton
PrimaryButton props: {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  loading?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

// Select
Select props: {
  options: { label: string; value: string }[];
  value: string;
  onChange: (value: string) => void;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
}

// Badge
Badge props: {
  status: OrderStatus;
  children: React.ReactNode;
}
```

---

## 8. FILE EXTENSION CONVENTION

- All frontend files use `.tsx` for React components and `.ts` for logic/types.
- The project is TypeScript throughout (no JavaScript files).
- Entry point: `/src/main.tsx` (as referenced in `public/index.html` via `<script type="module" src="/src/main.tsx"></script>`).

---

## 9. DESIGN TOKENS

```typescript
export const tokens = {
  colors: {
    primary: "#2563EB",
    primary_hover: "#1D4ED8",
    primary_light: "#DBEAFE",
    success: "#16A34A",
    success_light: "#DCFCE7",
    warning: "#EAB308",
    warning_light: "#FEF9C3",
    danger: "#DC2626",
    danger_light: "#FEE2E2",
    info: "#3B82F6",
    info_light: "#DBEAFE",
    background_light: "#F9FAFB",
    background_dark: "#111827",
    surface_light: "#FFFFFF",
    surface_dark: "#1F2937",
    text_primary_light: "#111827",
    text_primary_dark: "#F9FAFB",
    text_secondary_light: "#6B7280",
    text_secondary_dark: "#9CA3AF",
    border_light: "#E5E7EB",
    border_dark: "#374151",
    chart_colors: [
      "#2563EB",
      "#16A34A",
      "#EAB308",
      "#DC2626",
      "#8B5CF6",
      "#EC4899"
    ]
  },
  typography: {
    font_family: "Inter, sans-serif",
    headings: {
      h1: {
        size: "24px",
        weight: 700,
        line_height: "32px"
      },
      h2: {
        size: "20px",
        weight: 600,
        line_height: "28px"
      },
      h3: {
        size: "16px",
        weight: 600,
        line_height: "24px"
      }
    },
    body: {
      size: "14px",
      weight: 400,
      line_height: "20px"
    },
    small: {
      size: "12px",
      weight: 400,
      line_height: "16px"
    },
    kpi_value: {
      size: "32px",
      weight: 700,
      line_height: "40px"
    },
    kpi_label: {
      size: "14px",
      weight: 500,
      line_height: "20px"
    }
  },
  spacing: {
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "32px",
    "2xl": "48px"
  },
  border_radius: {
    sm: "4px",
    md: "8px",
    lg: "12px",
    full: "9999px"
  },
  shadows: {
    card: "0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)",
    card_hover: "0 4px 6px rgba(0,0,0,0.1), 0 2px 4px rgba(0,0,0,0.06)",
    dropdown: "0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)"
  },
  icon_image_style: "Lucide icons, 20px default size, stroke width 2, rounded caps",
  motion_interaction: "Transiciones de 300ms para hover y tema oscuro/claro. Tooltips con fade in 200ms. Spinner de carga animado."
};
```

## §1.2 Contrato API (OpenAPI 3.1)
> Ref obligatoria para tests de endpoints: usa los paths, schemas y status codes exactos de aquí.

```yaml
openapi: 3.1.0
info:
  title: Derived API Contract
  version: 1.0.0
paths:
  /api/distribution-centers:
    get:
      operationId: get_api_distribution_centers
      responses:
        '200':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
  /api/kpis:
    get:
      operationId: get_api_kpis
      responses:
        '200':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
  /api/orders:
    get:
      operationId: get_api_orders
      responses:
        '200':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
    post:
      operationId: post_api_orders
      responses:
        '201':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
  /api/orders/:id:
    delete:
      operationId: delete_api_orders_id
      responses:
        '204':
          description: Derived from SPEC.md
    get:
      operationId: get_api_orders_id
      responses:
        '200':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
    put:
      operationId: put_api_orders_id
      responses:
        '200':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
  /api/plant-volumes:
    get:
      operationId: get_api_plant_volumes
      responses:
        '200':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
  /api/plants:
    get:
      operationId: get_api_plants
      responses:
        '200':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
  /api/trends:
    get:
      operationId: get_api_trends
      responses:
        '200':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
```

## §1.3 Archivos de Test y Scripts a Crear (TDD — complemento de la estructura §1.1)
> La FILE STRUCTURE de §1.1 fue generada antes de los specs TDD — no incluye `tests/` ni `run_tests.sh`.
> Los siguientes archivos son OBLIGATORIOS. Créalos en los paths exactos indicados.
> ⚠️  NUNCA usar archivos `.spec.*` co-ubicados con el source.

**Scripts de ejecución (crear y hacer chmod +x):**
- `backend/api-service/run_tests.sh`
- `frontend/run_tests.sh`
- `frontend/src/run_tests.sh`

**Archivos de test (crear en los paths exactos):**
- `backend/api-service/tests/test_app.py`
- `backend/api-service/tests/test_distributionCenter.py`
- `backend/api-service/tests/test_distributionCenterService.py`
- `backend/api-service/tests/test_distributionCenters.py`
- `backend/api-service/tests/test_distributionCentersController.py`
- `backend/api-service/tests/test_env.py`
- `backend/api-service/tests/test_errorHandler.py`
- `backend/api-service/tests/test_errorMiddleware.py`
- `backend/api-service/tests/test_index.py`
- `backend/api-service/tests/test_index_d.py`
- `backend/api-service/tests/test_index_db.py`
- `backend/api-service/tests/test_kpiService.py`
- `backend/api-service/tests/test_kpis.py`
- `backend/api-service/tests/test_kpisController.py`
- `backend/api-service/tests/test_logger.py`
- `backend/api-service/tests/test_order.py`
- `backend/api-service/tests/test_orderService.py`
- `backend/api-service/tests/test_orders.py`
- `backend/api-service/tests/test_ordersController.py`
- `backend/api-service/tests/test_plant.py`
- `backend/api-service/tests/test_plantService.py`
- `backend/api-service/tests/test_plantVolumeService.py`
- `backend/api-service/tests/test_plantVolumes.py`
- `backend/api-service/tests/test_plantVolumesController.py`
- `backend/api-service/tests/test_plants.py`
- `backend/api-service/tests/test_plantsController.py`
- `backend/api-service/tests/test_redis.py`
- `backend/api-service/tests/test_trendService.py`
- `backend/api-service/tests/test_trends.py`
- `backend/api-service/tests/test_trendsController.py`
- `backend/api-service/tests/test_validation.py`
- `backend/api-service/tests/test_websocketServer.py`
- `frontend/src/tests/Dashboard.test.tsx`
- `frontend/tests/App.test.tsx`
- `frontend/tests/components/ui/Badge.test.tsx`
- `frontend/tests/components/ui/FilterBar.test.tsx`
- `frontend/tests/components/ui/Header.test.tsx`
- `frontend/tests/components/ui/KpiCard.test.tsx`
- `frontend/tests/components/ui/OrderForm.test.tsx`
- `frontend/tests/components/ui/OrdersTable.test.tsx`
- `frontend/tests/components/ui/PlantChart.test.tsx`
- `frontend/tests/components/ui/PrimaryButton.test.tsx`
- `frontend/tests/components/ui/Select.test.tsx`
- `frontend/tests/components/ui/TrendChart.test.tsx`
- `frontend/tests/components_ui_ErrorBanner.test.tsx`
- `frontend/tests/components_ui_Toast.test.tsx`
- `frontend/tests/hooks/useDistributionCenters.test.ts`
- `frontend/tests/hooks/useKpis.test.tsx`
- `frontend/tests/hooks/useOrders.test.ts`
- `frontend/tests/hooks/usePlantChart.test.tsx`
- `frontend/tests/hooks/usePlants.test.tsx`
- `frontend/tests/hooks/useTrendChart.test.tsx`
- `frontend/tests/hooks_useTheme.test.ts`
- `frontend/tests/hooks_useToast.test.ts`
- `frontend/tests/index_css.test.ts`
- `frontend/tests/main.test.tsx`
- `frontend/tests/styles_tokens.test.ts`
- `frontend/tests/types_index.test.ts`
- `frontend/tests/utils/api.test.ts`
- `frontend/tests/utils/format.test.ts`
- `frontend/tests/utils/websocket.test.ts`

---

# §2 Plan de Implementación

> **REGLA TDD OBLIGATORIA**
> 1. Escribe el ítem 🔴 TEST completo antes de tocar el ítem 🟢 PROD.
> 2. Corre los tests: deben fallar (RED). Si pasan sin código de producción, el test está mal.
> 3. Escribe el código de producción mínimo para que pasen (GREEN).
> 4. Si los tests fallan después del paso 3, corrige SOLO producción — nunca los tests.

## Wave 1

### 🟢 PROD — run_tests.sh — backend/api-service
> Crea el archivo `backend/api-service/run_tests.sh` con el siguiente contenido EXACTO (no lo modifiques ni resumas):
**Archivos:**
  - `backend/api-service/run_tests.sh`

**Detalle:**
```bash
#!/bin/bash
set -e
cd "$(dirname "$0")"
echo ">>> [backend/api-service] Installing Python test dependencies..."
pip install pytest pytest-cov pytest-asyncio httpx anyio aiosqlite     fastapi sqlalchemy pyjwt passlib bcrypt python-multipart -q 2>/dev/null || true
# Install project deps declared in requirements.txt if present
if [ -f "requirements.txt" ]; then
    pip install -r requirements.txt -q 2>/dev/null || true
fi
echo ">>> [backend/api-service] Running tests..."
# Override DB URLs to SQLite in-memory so tests run without a live database
export DATABASE_URL="sqlite+aiosqlite:///:memory:"
export ASYNC_DATABASE_URL="sqlite+aiosqlite:///:memory:"
export DB_URL="sqlite:///:memory:"
export TEST_DATABASE_URL="sqlite+aiosqlite:///:memory:"
export SECRET_KEY="test-secret-key"
export JWT_SECRET="test-secret-key"
# Add service dir + parent dirs to PYTHONPATH so both relative and package imports work
# This handles: microservice layout (from routes import ...) and
#               monolith layout (from app.routers.auth import ...)
export PYTHONPATH="$(pwd):$(dirname $(pwd)):$(dirname $(dirname $(pwd))):${PYTHONPATH:-}"
mkdir -p coverage
python -m pytest tests/ --tb=short -q \
  --cov=. --cov-report=term-missing \
  --cov-report=json:coverage/coverage.json \
  --no-header 2>&1 | tee /tmp/test_out_backend_api-service.txt
echo ">>> [backend/api-service] Done."
```

Luego ejecuta: `chmod +x backend/api-service/run_tests.sh`

### 🟢 PROD — run_tests.sh — frontend
> Crea el archivo `frontend/run_tests.sh` con el siguiente contenido EXACTO (no lo modifiques ni resumas):
**Archivos:**
  - `frontend/run_tests.sh`

**Detalle:**
```bash
#!/bin/bash
set -e
cd "$(dirname "$0")"
echo ">>> [frontend] Installing JS test dependencies..."
npm install -D jest ts-jest @types/jest jest-environment-jsdom --silent 2>/dev/null || true
echo ">>> [frontend] Running tests..."
npx jest --coverage --passWithNoTests 2>&1 | tee /tmp/test_out_frontend.txt
echo ">>> [frontend] Done."
```

Luego ejecuta: `chmod +x frontend/run_tests.sh`

### 🟢 PROD — run_tests.sh — frontend/src
> Crea el archivo `frontend/src/run_tests.sh` con el siguiente contenido EXACTO (no lo modifiques ni resumas):
**Archivos:**
  - `frontend/src/run_tests.sh`

**Detalle:**
```bash
#!/bin/bash
set -e
cd "$(dirname "$0")"
echo ">>> [frontend/src] Installing JS test dependencies..."
npm install -D jest ts-jest @types/jest jest-environment-jsdom --silent 2>/dev/null || true
echo ">>> [frontend/src] Running tests..."
npx jest --coverage --passWithNoTests 2>&1 | tee /tmp/test_out_frontend_src.txt
echo ">>> [frontend/src] Done."
```

Luego ejecuta: `chmod +x frontend/src/run_tests.sh`

### 🔴 TEST — Tests: backend/api-service/src/config/env.ts
> Ref: §1.1 (modelos de `backend/api-service/src/config/env.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_env.py`

**Casos de prueba (implementar todos):**
- `test_env_loads_all_required_variables_successfully`: When all required environment variables are present in .env, env.ts must load and validate them successfully without raising errors.
  - Input: `{'env': {'PORT': '23001', 'POSTGRES_HOST': 'localhost', 'POSTGRES_PORT': '25432', 'POSTGRES_USER': 'user', 'POSTGRES_PASSWORD': 'pass', 'POSTGRES_DB': 'db', 'REDIS_HOST': 'localhost', 'REDIS_PORT': '26379'}}`
  - Expected: `{'result': 'success', 'loaded_vars': ['PORT', 'POSTGRES_HOST', 'POSTGRES_PORT', 'POSTGRES_USER', 'POSTGRES_PASSWORD', 'POSTGRES_DB', 'REDIS_HOST', 'REDIS_PORT']}`
- `test_env_missing_required_variable_raises_validation_error`: If a required environment variable (e.g. POSTGRES_PASSWORD) is missing, env.ts must raise a validation error and not load the config.
  - Input: `{'env': {'PORT': '23001', 'POSTGRES_HOST': 'localhost', 'POSTGRES_PORT': '25432', 'POSTGRES_USER': 'user', 'POSTGRES_DB': 'db', 'REDIS_HOST': 'localhost', 'REDIS_PORT': '26379'}}`
  - Expected: `{'result': 'error', 'error_type': 'ValidationError', 'missing_field': 'POSTGRES_PASSWORD'}`
- `test_env_invalid_port_type_raises_validation_error`: If PORT or POSTGRES_PORT is not a valid integer, env.ts must raise a validation error.
  - Input: `{'env': {'PORT': 'not_a_number', 'POSTGRES_HOST': 'localhost', 'POSTGRES_PORT': '25432', 'POSTGRES_USER': 'user', 'POSTGRES_PASSWORD': 'pass', 'POSTGRES_DB': 'db', 'REDIS_HOST': 'localhost', 'REDIS_PORT': '26379'}}`
  - Expected: `{'result': 'error', 'error_type': 'ValidationError', 'invalid_field': 'PORT'}`
- `test_env_accepts_additional_non_required_variables`: env.ts must ignore and not fail if extra, non-required environment variables are present in .env.
  - Input: `{'env': {'PORT': '23001', 'POSTGRES_HOST': 'localhost', 'POSTGRES_PORT': '25432', 'POSTGRES_USER': 'user', 'POSTGRES_PASSWORD': 'pass', 'POSTGRES_DB': 'db', 'REDIS_HOST': 'localhost', 'REDIS_PORT': '26379', 'EXTRA_VAR': 'should_be_ignored'}}`
  - Expected: `{'result': 'success', 'loaded_vars': ['PORT', 'POSTGRES_HOST', 'POSTGRES_PORT', 'POSTGRES_USER', 'POSTGRES_PASSWORD', 'POSTGRES_DB', 'REDIS_HOST', 'REDIS_PORT']}`
- `test_env_empty_string_for_required_variable_raises_validation_error`: If a required environment variable is set to an empty string, env.ts must raise a validation error.
  - Input: `{'env': {'PORT': '23001', 'POSTGRES_HOST': 'localhost', 'POSTGRES_PORT': '25432', 'POSTGRES_USER': '', 'POSTGRES_PASSWORD': 'pass', 'POSTGRES_DB': 'db', 'REDIS_HOST': 'localhost', 'REDIS_PORT': '26379'}}`
  - Expected: `{'result': 'error', 'error_type': 'ValidationError', 'invalid_field': 'POSTGRES_USER'}`

### 🔴 TEST — Tests: backend/api-service/src/types/index.d.ts
> Ref: §1.1 (modelos de `backend/api-service/src/types/index.d.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_index_d.py`

**Casos de prueba (implementar todos):**
- `test_order_interface_matches_spec`: The Order interface in index.d.ts must include all fields as defined in SPEC.md, with correct types and optionality.
  - Expected: `{'fields': [{'name': 'id', 'type': 'number', 'optional': False}, {'name': 'plant', 'type': 'string', 'optional': False}, {'name': 'destination_center', 'type': 'string', 'optional': False}, {'name': 'quantity', 'type': 'number', 'optional': False}, {'name': 'status', 'type': 'OrderStatus', 'optional': False}, {'name': 'dispatch_date', 'type': 'string', 'optional': False}, {'name': 'delivery_date', 'type': 'string | null', 'optional': True}, {'name': 'created_at', 'type': 'string', 'optional': False}, {'name': 'updated_at', 'type': 'string', 'optional': False}]}`
- `test_order_status_enum_values_match_spec`: The OrderStatus type in index.d.ts must be a union of 'delivered', 'in_transit', 'pending', 'cancelled'.
  - Expected: `{'enum_values': ['delivered', 'in_transit', 'pending', 'cancelled']}`
- `test_api_error_interface_matches_spec`: The ApiError interface in index.d.ts must have a single field 'detail' of type string.
  - Expected: `{'fields': [{'name': 'detail', 'type': 'string', 'optional': False}]}`
- `test_kpi_metrics_interface_fields_and_types`: The KpiMetrics interface in index.d.ts must include all fields from SPEC.md with correct types.
  - Expected: `{'fields': [{'name': 'dispatched_units', 'type': 'number', 'optional': False}, {'name': 'completed_orders', 'type': 'number', 'optional': False}, {'name': 'avg_lead_time_days', 'type': 'number', 'optional': False}, {'name': 'fulfillment_rate', 'type': 'number', 'optional': False}, {'name': 'dispatched_units_delta', 'type': 'number', 'optional': False}, {'name': 'completed_orders_delta', 'type': 'number', 'optional': False}, {'name': 'avg_lead_time_delta', 'type': 'number', 'optional': False}, {'name': 'fulfillment_rate_delta', 'type': 'number', 'optional': False}]}`
- `test_distribution_center_interface_fields_and_types`: The DistributionCenter interface in index.d.ts must include id (number), name (string), and plant (string) fields.
  - Expected: `{'fields': [{'name': 'id', 'type': 'number', 'optional': False}, {'name': 'name', 'type': 'string', 'optional': False}, {'name': 'plant', 'type': 'string', 'optional': False}]}`

### 🟢 PROD — Foundation — shared types, interfaces, DB schemas, config
> Create all shared code and configuration required by backend and frontend. Includes: TypeScript interfaces/enums for all data contracts, shared config/constants, utility functions, PostgreSQL schema (DDL), and backend environment validation.
**Archivos:**
  - `backend/api-service/src/config/env.ts`  
  - `backend/api-service/src/types/index.d.ts`


### 🟢 PROD — Infrastructure & Deployment
> Provide complete orchestration for local and production deployment. Includes: Docker Compose for all services (backend, frontend, PostgreSQL, Redis), healthchecks, .env.example, run.sh for zero-manual setup, .gitignore/.dockerignore, and documentation.
**Archivos:**
  - `docker-compose.yml`  
  - `run.sh`  
  - `README.md`


## Wave 2

### 🔴 TEST — Tests: backend/api-service/src/index.ts
> Ref: §1.1 (modelos de `backend/api-service/src/index.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_index.py`

**Casos de prueba (implementar todos):**
- `test_service_starts_and_listens_on_port_23001`: Service entry point loads environment variables, connects to PostgreSQL and Redis, and starts Express app and WebSocket server on port 23001.
  - Expected: `{'status_code': 200, 'service_running': True, 'websocket_running': True, 'port': 23001}`
- `test_missing_env_vars_causes_startup_failure`: Service fails to start and logs error if required environment variables are missing.
  - Input: `{'env_vars': {'DATABASE_URL': None}}`
  - Expected: `{'startup_failed': True, 'error_logged': True}`
- `test_db_connection_failure_logs_error_and_exits`: If PostgreSQL connection fails at startup, service logs error and does not start.
  - Input: `{'DATABASE_URL': 'invalid'}`
  - Expected: `{'startup_failed': True, 'error_logged': True}`

### 🔴 TEST — Tests: backend/api-service/src/app.ts
> Ref: §1.1 (modelos de `backend/api-service/src/app.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_app.py`

**Casos de prueba (implementar todos):**
- `test_healthcheck_endpoint_returns_200`: GET /healthcheck returns 200 OK with expected body.
  - Input: `{'method': 'GET', 'path': '/healthcheck'}`
  - Expected: `{'status_code': 200, 'body_contains': ['status']}`
- `test_404_for_unknown_route_returns_apierror`: Request to unknown route returns 404 with ApiError response.
  - Input: `{'method': 'GET', 'path': '/api/unknown'}`
  - Expected: `{'status_code': 404, 'body': {'detail': 'Not Found'}}`
- `test_error_handling_returns_apierror_on_exception`: Unhandled exceptions in route handlers return 500 with ApiError response.
  - Input: `{'simulate_exception': True}`
  - Expected: `{'status_code': 500, 'body_contains': ['detail']}`

### 🔴 TEST — Tests: backend/api-service/src/routes/orders.ts
> Ref: §1.1 (modelos de `backend/api-service/src/routes/orders.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_orders.py`

**Casos de prueba (implementar todos):**
- `test_get_orders_returns_paginated_orders`: GET /api/orders returns paginated list of orders with total, page, and page_size fields.
  - Input: `{'method': 'GET', 'path': '/api/orders'}`
  - Expected: `{'status_code': 200, 'body_contains': ['orders', 'total', 'page', 'page_size']}`
- `test_post_orders_creates_order_and_returns_201`: POST /api/orders with valid OrderCreate body creates an order and returns 201 with Order object.
  - Input: `{'method': 'POST', 'path': '/api/orders', 'json': {'plant': 'Plant A', 'destination_center': 'Center 1', 'quantity': 100, 'status': 'pending', 'dispatch_date': '2024-06-01'}}`
  - Expected: `{'status_code': 201, 'body_contains': ['id', 'plant', 'destination_center', 'quantity', 'status', 'dispatch_date', 'created_at', 'updated_at']}`
- `test_post_orders_missing_required_field_returns_400`: POST /api/orders with missing required field (e.g., plant) returns 400 with ApiError.
  - Input: `{'method': 'POST', 'path': '/api/orders', 'json': {'destination_center': 'Center 1', 'quantity': 100, 'status': 'pending', 'dispatch_date': '2024-06-01'}}`
  - Expected: `{'status_code': 400, 'body_contains': ['detail']}`
- `test_get_order_by_id_returns_order`: GET /api/orders/:id returns the order with the specified id.
  - Input: `{'method': 'GET', 'path': '/api/orders/1'}`
  - Expected: `{'status_code': 200, 'body_contains': ['id', 'plant', 'destination_center', 'quantity', 'status', 'dispatch_date', 'created_at', 'updated_at']}`
- `test_get_order_by_id_not_found_returns_404`: GET /api/orders/:id for non-existent id returns 404 with ApiError.
  - Input: `{'method': 'GET', 'path': '/api/orders/9999'}`
  - Expected: `{'status_code': 404, 'body_contains': ['detail']}`
- `test_put_order_updates_order_and_returns_200`: PUT /api/orders/:id with valid OrderCreate body updates the order and returns 200 with updated Order.
  - Input: `{'method': 'PUT', 'path': '/api/orders/1', 'json': {'plant': 'Plant B', 'destination_center': 'Center 2', 'quantity': 200, 'status': 'in_transit', 'dispatch_date': '2024-06-02'}}`
  - Expected: `{'status_code': 200, 'body_contains': ['id', 'plant', 'destination_center', 'quantity', 'status', 'dispatch_date', 'created_at', 'updated_at']}`
- `test_put_order_invalid_status_returns_400`: PUT /api/orders/:id with invalid status value returns 400 with ApiError.
  - Input: `{'method': 'PUT', 'path': '/api/orders/1', 'json': {'plant': 'Plant B', 'destination_center': 'Center 2', 'quantity': 200, 'status': 'unknown_status', 'dispatch_date': '2024-06-02'}}`
  - Expected: `{'status_code': 400, 'body_contains': ['detail']}`
- `test_delete_order_returns_204_and_success_true`: DELETE /api/orders/:id deletes the order and returns 204 with { success: true }.
  - Input: `{'method': 'DELETE', 'path': '/api/orders/1'}`
  - Expected: `{'status_code': 204, 'body': {'success': True}}`
- `test_delete_order_not_found_returns_404`: DELETE /api/orders/:id for non-existent id returns 404 with ApiError.
  - Input: `{'method': 'DELETE', 'path': '/api/orders/9999'}`
  - Expected: `{'status_code': 404, 'body_contains': ['detail']}`

### 🔴 TEST — Tests: backend/api-service/src/routes/plants.ts
> Ref: §1.1 (modelos de `backend/api-service/src/routes/plants.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_plants.py`

**Casos de prueba (implementar todos):**
- `test_get_plants_returns_list_of_plants`: GET /api/plants returns a list of Plant objects in 'plants' field.
  - Input: `{'method': 'GET', 'path': '/api/plants'}`
  - Expected: `{'status_code': 200, 'body_contains': ['plants']}`
- `test_get_plants_empty_returns_empty_list`: GET /api/plants returns empty list if no plants exist.
  - Input: `{'method': 'GET', 'path': '/api/plants'}`
  - Expected: `{'status_code': 200, 'body': {'plants': []}}`
- `test_get_plants_db_error_returns_500`: GET /api/plants returns 500 with ApiError if database error occurs.
  - Input: `{'method': 'GET', 'path': '/api/plants', 'simulate_db_error': True}`
  - Expected: `{'status_code': 500, 'body_contains': ['detail']}`

### 🔴 TEST — Tests: backend/api-service/src/routes/distributionCenters.ts
> Ref: §1.1 (modelos de `backend/api-service/src/routes/distributionCenters.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_distributionCenters.py`

**Casos de prueba (implementar todos):**
- `test_get_distribution_centers_returns_centers`: GET /api/distribution-centers returns a list of DistributionCenter objects in 'centers' field.
  - Input: `{'method': 'GET', 'path': '/api/distribution-centers'}`
  - Expected: `{'status_code': 200, 'body_contains': ['centers']}`
- `test_get_distribution_centers_with_plant_filter`: GET /api/distribution-centers?plant=PlantA returns only centers for the specified plant.
  - Input: `{'method': 'GET', 'path': '/api/distribution-centers?plant=PlantA'}`
  - Expected: `{'status_code': 200, 'body_contains': ['centers']}`
- `test_get_distribution_centers_db_error_returns_500`: GET /api/distribution-centers returns 500 with ApiError if database error occurs.
  - Input: `{'method': 'GET', 'path': '/api/distribution-centers', 'simulate_db_error': True}`
  - Expected: `{'status_code': 500, 'body_contains': ['detail']}`

### 🔴 TEST — Tests: backend/api-service/src/routes/kpis.ts
> Ref: §1.1 (modelos de `backend/api-service/src/routes/kpis.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_kpis.py`

**Casos de prueba (implementar todos):**
- `test_get_kpis_returns_kpi_metrics`: GET /api/kpis returns KPI metrics object with all required fields.
  - Input: `{'method': 'GET', 'path': '/api/kpis'}`
  - Expected: `{'status_code': 200, 'body_contains': ['dispatched_units', 'completed_orders', 'avg_lead_time_days', 'fulfillment_rate', 'dispatched_units_delta', 'completed_orders_delta', 'avg_lead_time_delta', 'fulfillment_rate_delta']}`
- `test_get_kpis_with_plant_and_status_filters`: GET /api/kpis?plant=PlantA&status=delivered returns filtered KPI metrics.
  - Input: `{'method': 'GET', 'path': '/api/kpis?plant=PlantA&status=delivered'}`
  - Expected: `{'status_code': 200, 'body_contains': ['dispatched_units', 'completed_orders', 'avg_lead_time_days', 'fulfillment_rate']}`
- `test_get_kpis_db_error_returns_500`: GET /api/kpis returns 500 with ApiError if database error occurs.
  - Input: `{'method': 'GET', 'path': '/api/kpis', 'simulate_db_error': True}`
  - Expected: `{'status_code': 500, 'body_contains': ['detail']}`

### 🔴 TEST — Tests: backend/api-service/src/routes/trends.ts
> Ref: §1.1 (modelos de `backend/api-service/src/routes/trends.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_trends.py`

**Casos de prueba (implementar todos):**
- `test_get_trends_returns_trend_data`: GET /api/trends returns an object with 'data' field containing TrendDataPoint array.
  - Input: `{'method': 'GET', 'path': '/api/trends'}`
  - Expected: `{'status_code': 200, 'body_contains': ['data']}`
- `test_get_trends_with_plant_filter`: GET /api/trends?plant=PlantA returns trend data filtered by plant.
  - Input: `{'method': 'GET', 'path': '/api/trends?plant=PlantA'}`
  - Expected: `{'status_code': 200, 'body_contains': ['data']}`
- `test_get_trends_db_error_returns_500`: GET /api/trends returns 500 with ApiError if database error occurs.
  - Input: `{'method': 'GET', 'path': '/api/trends', 'simulate_db_error': True}`
  - Expected: `{'status_code': 500, 'body_contains': ['detail']}`

### 🔴 TEST — Tests: backend/api-service/src/routes/plantVolumes.ts
> Ref: §1.1 (modelos de `backend/api-service/src/routes/plantVolumes.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_plantVolumes.py`

**Casos de prueba (implementar todos):**
- `test_get_plant_volumes_returns_data`: GET /api/plant-volumes returns an object with 'data' field containing PlantVolumeData array.
  - Input: `{'method': 'GET', 'path': '/api/plant-volumes'}`
  - Expected: `{'status_code': 200, 'body_contains': ['data']}`
- `test_get_plant_volumes_with_period_filter`: GET /api/plant-volumes?period=month returns plant volume data for the specified period.
  - Input: `{'method': 'GET', 'path': '/api/plant-volumes?period=month'}`
  - Expected: `{'status_code': 200, 'body_contains': ['data']}`
- `test_get_plant_volumes_db_error_returns_500`: GET /api/plant-volumes returns 500 with ApiError if database error occurs.
  - Input: `{'method': 'GET', 'path': '/api/plant-volumes', 'simulate_db_error': True}`
  - Expected: `{'status_code': 500, 'body_contains': ['detail']}`

### 🔴 TEST — Tests: backend/api-service/src/ws/websocketServer.ts
> Ref: §1.1 (modelos de `backend/api-service/src/ws/websocketServer.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_websocketServer.py`

**Casos de prueba (implementar todos):**
- `test_websocket_order_created_event_broadcast`: WebSocket server broadcasts 'order_created' event with Order object to all connected clients when a new order is created.
  - Input: `{'websocket_path': '/ws/orders', 'trigger': 'order_created'}`
  - Expected: `{'event_type': 'order_created', 'order_fields': ['id', 'plant', 'destination_center', 'quantity', 'status', 'dispatch_date', 'created_at', 'updated_at']}`
- `test_websocket_order_updated_event_broadcast`: WebSocket server broadcasts 'order_updated' event with updated Order object to all connected clients when an order is updated.
  - Input: `{'websocket_path': '/ws/orders', 'trigger': 'order_updated'}`
  - Expected: `{'event_type': 'order_updated', 'order_fields': ['id', 'plant', 'destination_center', 'quantity', 'status', 'dispatch_date', 'created_at', 'updated_at']}`
- `test_websocket_order_deleted_event_broadcast`: WebSocket server broadcasts 'order_deleted' event with Order object to all connected clients when an order is deleted.
  - Input: `{'websocket_path': '/ws/orders', 'trigger': 'order_deleted'}`
  - Expected: `{'event_type': 'order_deleted', 'order_fields': ['id', 'plant', 'destination_center', 'quantity', 'status', 'dispatch_date', 'created_at', 'updated_at']}`
- `test_websocket_invalid_path_returns_error`: Connecting to an invalid WebSocket path returns an error or closes the connection.
  - Input: `{'websocket_path': '/ws/invalid'}`
  - Expected: `{'connection_closed': True, 'error': True}`

### 🔴 TEST — Tests: backend/api-service/src/db/index.ts
> Ref: §1.1 (modelos de `backend/api-service/src/db/index.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_index_db.py`

**Casos de prueba (implementar todos):**
- `test_postgresql_connection_successful`: Database connection pool successfully connects to SQLite in-memory database in tests.
  - Expected: `{'connection_successful': True}`
- `test_postgresql_connection_failure_raises_error`: Invalid database URL causes connection failure and raises error.
  - Input: `{'DATABASE_URL': 'invalid'}`
  - Expected: `{'connection_successful': False, 'error_raised': True}`
- `test_connection_pool_reuses_connections`: Connection pool reuses connections for multiple queries.
  - Expected: `{'connections_reused': True}`

### 🔴 TEST — Tests: backend/api-service/src/db/redis.ts
> Ref: §1.1 (modelos de `backend/api-service/src/db/redis.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_redis.py`

**Casos de prueba (implementar todos):**
- `test_redis_connection_successful`: Redis connection is established successfully with valid configuration.
  - Input: `{'REDIS_URL': 'redis://localhost:6379'}`
  - Expected: `{'connection_successful': True}`
- `test_redis_connection_failure_raises_error`: Invalid Redis URL causes connection failure and raises error.
  - Input: `{'REDIS_URL': 'invalid'}`
  - Expected: `{'connection_successful': False, 'error_raised': True}`
- `test_redis_pubsub_message_delivery`: Published message on a channel is received by subscriber.
  - Input: `{'channel': 'orders', 'message': 'test'}`
  - Expected: `{'message_received': True}`

### 🔴 TEST — Tests: backend/api-service/src/models/order.ts
> Ref: §1.1 (modelos de `backend/api-service/src/models/order.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_order.py`

**Casos de prueba (implementar todos):**
- `test_order_model_creates_and_reads_order`: Order model can create and retrieve an Order with all required fields.
  - Input: `{'order_data': {'plant': 'Plant A', 'destination_center': 'Center 1', 'quantity': 100, 'status': 'pending', 'dispatch_date': '2024-06-01'}}`
  - Expected: `{'order_created': True, 'fields_present': ['id', 'plant', 'destination_center', 'quantity', 'status', 'dispatch_date', 'created_at', 'updated_at']}`
- `test_order_model_missing_required_field_raises_error`: Creating an Order with missing required field (e.g., plant) raises validation error.
  - Input: `{'order_data': {'destination_center': 'Center 1', 'quantity': 100, 'status': 'pending', 'dispatch_date': '2024-06-01'}}`
  - Expected: `{'validation_error': True}`
- `test_order_model_invalid_status_raises_error`: Creating an Order with invalid status value raises validation error.
  - Input: `{'order_data': {'plant': 'Plant A', 'destination_center': 'Center 1', 'quantity': 100, 'status': 'invalid_status', 'dispatch_date': '2024-06-01'}}`
  - Expected: `{'validation_error': True}`

### 🔴 TEST — Tests: backend/api-service/src/models/plant.ts
> Ref: §1.1 (modelos de `backend/api-service/src/models/plant.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_plant.py`

**Casos de prueba (implementar todos):**
- `test_plant_model_creates_valid_plant`: Creating a Plant instance with valid id and name should succeed and persist in the database.
  - Input: `{'id': 1, 'name': 'Plant A'}`
  - Expected: `{'id': 1, 'name': 'Plant A'}`
- `test_plant_model_missing_name_raises_error`: Creating a Plant instance without a name should raise a validation error.
  - Input: `{'id': 2}`
  - Expected: `{'raises': 'IntegrityError'}`
- `test_plant_model_duplicate_id_raises_error`: Creating two Plant instances with the same id should raise a unique constraint error.
  - Input: `[{'id': 3, 'name': 'Plant B'}, {'id': 3, 'name': 'Plant C'}]`
  - Expected: `{'raises': 'IntegrityError'}`

### 🔴 TEST — Tests: backend/api-service/src/models/distributionCenter.ts
> Ref: §1.1 (modelos de `backend/api-service/src/models/distributionCenter.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_distributionCenter.py`

**Casos de prueba (implementar todos):**
- `test_distribution_center_model_creates_valid_center`: Creating a DistributionCenter instance with valid id, name, and plant should succeed and persist in the database.
  - Input: `{'id': 1, 'name': 'Center A', 'plant': 'Plant A'}`
  - Expected: `{'id': 1, 'name': 'Center A', 'plant': 'Plant A'}`
- `test_distribution_center_model_missing_name_raises_error`: Creating a DistributionCenter instance without a name should raise a validation error.
  - Input: `{'id': 2, 'plant': 'Plant B'}`
  - Expected: `{'raises': 'IntegrityError'}`
- `test_distribution_center_model_missing_plant_raises_error`: Creating a DistributionCenter instance without a plant should raise a validation error.
  - Input: `{'id': 3, 'name': 'Center B'}`
  - Expected: `{'raises': 'IntegrityError'}`

### 🔴 TEST — Tests: backend/api-service/src/controllers/ordersController.ts
> Ref: §1.1 (modelos de `backend/api-service/src/controllers/ordersController.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_ordersController.py`

**Casos de prueba (implementar todos):**
- `test_get_orders_returns_paginated_orders`: GET /api/orders should return a paginated list of orders with correct fields and status 200.
  - Input: `{'method': 'GET', 'path': '/api/orders', 'query': {'page': 1, 'page_size': 10}}`
  - Expected: `{'status_code': 200, 'fields': ['orders', 'total', 'page', 'page_size']}`
- `test_post_orders_creates_order_and_returns_201`: POST /api/orders with valid OrderCreate body should create an order and return status 201 with the created order.
  - Input: `{'method': 'POST', 'path': '/api/orders', 'body': {'plant': 'Plant A', 'destination_center': 'Center A', 'quantity': 100, 'status': 'pending', 'dispatch_date': '2024-06-01'}}`
  - Expected: `{'status_code': 201, 'fields': ['id', 'plant', 'destination_center', 'quantity', 'status', 'dispatch_date', 'created_at', 'updated_at']}`
- `test_post_orders_missing_required_field_returns_400`: POST /api/orders with missing required field (e.g., plant) should return 400 with ApiError.
  - Input: `{'method': 'POST', 'path': '/api/orders', 'body': {'destination_center': 'Center A', 'quantity': 100, 'status': 'pending', 'dispatch_date': '2024-06-01'}}`
  - Expected: `{'status_code': 400, 'fields': ['detail']}`
- `test_get_order_by_id_returns_order`: GET /api/orders/:id with a valid id should return the order and status 200.
  - Input: `{'method': 'GET', 'path': '/api/orders/1'}`
  - Expected: `{'status_code': 200, 'fields': ['id', 'plant', 'destination_center', 'quantity', 'status', 'dispatch_date', 'created_at', 'updated_at']}`
- `test_get_order_by_id_not_found_returns_404`: GET /api/orders/:id with a non-existent id should return 404 with ApiError.
  - Input: `{'method': 'GET', 'path': '/api/orders/9999'}`
  - Expected: `{'status_code': 404, 'fields': ['detail']}`
- `test_put_order_updates_order`: PUT /api/orders/:id with valid data should update the order and return status 200 with updated order.
  - Input: `{'method': 'PUT', 'path': '/api/orders/1', 'body': {'plant': 'Plant A', 'destination_center': 'Center A', 'quantity': 200, 'status': 'in_transit', 'dispatch_date': '2024-06-02'}}`
  - Expected: `{'status_code': 200, 'fields': ['id', 'plant', 'destination_center', 'quantity', 'status', 'dispatch_date', 'created_at', 'updated_at']}`
- `test_put_order_invalid_status_returns_400`: PUT /api/orders/:id with invalid status value should return 400 with ApiError.
  - Input: `{'method': 'PUT', 'path': '/api/orders/1', 'body': {'plant': 'Plant A', 'destination_center': 'Center A', 'quantity': 200, 'status': 'unknown_status', 'dispatch_date': '2024-06-02'}}`
  - Expected: `{'status_code': 400, 'fields': ['detail']}`
- `test_delete_order_deletes_and_returns_204`: DELETE /api/orders/:id with a valid id should delete the order and return status 204.
  - Input: `{'method': 'DELETE', 'path': '/api/orders/1'}`
  - Expected: `{'status_code': 204}`
- `test_delete_order_not_found_returns_404`: DELETE /api/orders/:id with a non-existent id should return 404 with ApiError.
  - Input: `{'method': 'DELETE', 'path': '/api/orders/9999'}`
  - Expected: `{'status_code': 404, 'fields': ['detail']}`

### 🔴 TEST — Tests: backend/api-service/src/controllers/plantsController.ts
> Ref: §1.1 (modelos de `backend/api-service/src/controllers/plantsController.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_plantsController.py`

**Casos de prueba (implementar todos):**
- `test_get_plants_returns_list_of_plants`: GET /api/plants should return a list of plants with status 200 and correct fields.
  - Input: `{'method': 'GET', 'path': '/api/plants'}`
  - Expected: `{'status_code': 200, 'fields': ['plants']}`
- `test_get_plants_empty_returns_empty_list`: GET /api/plants when no plants exist should return an empty list.
  - Input: `{'method': 'GET', 'path': '/api/plants'}`
  - Expected: `{'status_code': 200, 'plants': []}`
- `test_get_plants_db_error_returns_500`: GET /api/plants when a database error occurs should return 500 with ApiError.
  - Input: `{'method': 'GET', 'path': '/api/plants'}`
  - Expected: `{'status_code': 500, 'fields': ['detail']}`

### 🔴 TEST — Tests: backend/api-service/src/controllers/distributionCentersController.ts
> Ref: §1.1 (modelos de `backend/api-service/src/controllers/distributionCentersController.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_distributionCentersController.py`

**Casos de prueba (implementar todos):**
- `test_get_distribution_centers_returns_list`: GET /api/distribution-centers should return a list of centers with status 200 and correct fields.
  - Input: `{'method': 'GET', 'path': '/api/distribution-centers'}`
  - Expected: `{'status_code': 200, 'fields': ['centers']}`
- `test_get_distribution_centers_with_plant_filter`: GET /api/distribution-centers?plant=PlantA should return only centers for PlantA.
  - Input: `{'method': 'GET', 'path': '/api/distribution-centers', 'query': {'plant': 'PlantA'}}`
  - Expected: `{'status_code': 200, 'fields': ['centers']}`
- `test_get_distribution_centers_db_error_returns_500`: GET /api/distribution-centers when a database error occurs should return 500 with ApiError.
  - Input: `{'method': 'GET', 'path': '/api/distribution-centers'}`
  - Expected: `{'status_code': 500, 'fields': ['detail']}`

### 🔴 TEST — Tests: backend/api-service/src/controllers/kpisController.ts
> Ref: §1.1 (modelos de `backend/api-service/src/controllers/kpisController.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_kpisController.py`

**Casos de prueba (implementar todos):**
- `test_get_kpis_returns_kpi_metrics`: GET /api/kpis should return KPI metrics with status 200 and all required fields.
  - Input: `{'method': 'GET', 'path': '/api/kpis'}`
  - Expected: `{'status_code': 200, 'fields': ['dispatched_units', 'completed_orders', 'avg_lead_time_days', 'fulfillment_rate', 'dispatched_units_delta', 'completed_orders_delta', 'avg_lead_time_delta', 'fulfillment_rate_delta']}`
- `test_get_kpis_with_plant_and_status_filters`: GET /api/kpis?plant=PlantA&status=delivered should return filtered KPI metrics.
  - Input: `{'method': 'GET', 'path': '/api/kpis', 'query': {'plant': 'PlantA', 'status': 'delivered'}}`
  - Expected: `{'status_code': 200, 'fields': ['dispatched_units', 'completed_orders', 'avg_lead_time_days', 'fulfillment_rate', 'dispatched_units_delta', 'completed_orders_delta', 'avg_lead_time_delta', 'fulfillment_rate_delta']}`
- `test_get_kpis_db_error_returns_500`: GET /api/kpis when a database error occurs should return 500 with ApiError.
  - Input: `{'method': 'GET', 'path': '/api/kpis'}`
  - Expected: `{'status_code': 500, 'fields': ['detail']}`

### 🔴 TEST — Tests: backend/api-service/src/controllers/trendsController.ts
> Ref: §1.1 (modelos de `backend/api-service/src/controllers/trendsController.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_trendsController.py`

**Casos de prueba (implementar todos):**
- `test_get_trends_returns_trend_data`: GET /api/trends should return trend data with status 200 and correct fields.
  - Input: `{'method': 'GET', 'path': '/api/trends'}`
  - Expected: `{'status_code': 200, 'fields': ['data']}`
- `test_get_trends_with_plant_filter`: GET /api/trends?plant=PlantA should return trend data filtered by plant.
  - Input: `{'method': 'GET', 'path': '/api/trends', 'query': {'plant': 'PlantA'}}`
  - Expected: `{'status_code': 200, 'fields': ['data']}`
- `test_get_trends_db_error_returns_500`: GET /api/trends when a database error occurs should return 500 with ApiError.
  - Input: `{'method': 'GET', 'path': '/api/trends'}`
  - Expected: `{'status_code': 500, 'fields': ['detail']}`

### 🔴 TEST — Tests: backend/api-service/src/controllers/plantVolumesController.ts
> Ref: §1.1 (modelos de `backend/api-service/src/controllers/plantVolumesController.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_plantVolumesController.py`

**Casos de prueba (implementar todos):**
- `test_get_plant_volumes_returns_data`: GET /api/plant-volumes should return plant volume data with status 200 and correct fields.
  - Input: `{'method': 'GET', 'path': '/api/plant-volumes'}`
  - Expected: `{'status_code': 200, 'fields': ['data']}`
- `test_get_plant_volumes_with_period_filter`: GET /api/plant-volumes?period=month should return plant volume data for the specified period.
  - Input: `{'method': 'GET', 'path': '/api/plant-volumes', 'query': {'period': 'month'}}`
  - Expected: `{'status_code': 200, 'fields': ['data']}`
- `test_get_plant_volumes_db_error_returns_500`: GET /api/plant-volumes when a database error occurs should return 500 with ApiError.
  - Input: `{'method': 'GET', 'path': '/api/plant-volumes'}`
  - Expected: `{'status_code': 500, 'fields': ['detail']}`

### 🔴 TEST — Tests: backend/api-service/src/services/orderService.ts
> Ref: §1.1 (modelos de `backend/api-service/src/services/orderService.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_orderService.py`

**Casos de prueba (implementar todos):**
- `test_create_order_with_valid_data_succeeds`: orderService.createOrder with valid OrderCreate data should create and return an Order.
  - Input: `{'plant': 'Plant A', 'destination_center': 'Center A', 'quantity': 50, 'status': 'pending', 'dispatch_date': '2024-06-01'}`
  - Expected: `{'plant': 'Plant A', 'destination_center': 'Center A', 'quantity': 50, 'status': 'pending', 'dispatch_date': '2024-06-01'}`
- `test_create_order_with_invalid_status_raises_error`: orderService.createOrder with invalid status should raise a validation error.
  - Input: `{'plant': 'Plant A', 'destination_center': 'Center A', 'quantity': 50, 'status': 'invalid_status', 'dispatch_date': '2024-06-01'}`
  - Expected: `{'raises': 'ValueError'}`
- `test_update_order_with_missing_fields_raises_error`: orderService.updateOrder with missing required fields should raise a validation error.
  - Input: `{'id': 1, 'order_data': {'destination_center': 'Center A', 'quantity': 50, 'status': 'pending'}}`
  - Expected: `{'raises': 'ValueError'}`

### 🔴 TEST — Tests: backend/api-service/src/services/plantService.ts
> Ref: §1.1 (modelos de `backend/api-service/src/services/plantService.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_plantService.py`

**Casos de prueba (implementar todos):**
- `test_get_all_plants_returns_list`: plantService.getAllPlants should return a list of Plant objects.
  - Expected: `{'type': 'list', 'item_fields': ['id', 'name']}`
- `test_get_plant_by_id_returns_plant`: plantService.getPlantById with a valid id should return the Plant object.
  - Input: `{'id': 1}`
  - Expected: `{'id': 1, 'name': 'Plant A'}`
- `test_get_plant_by_id_not_found_raises_error`: plantService.getPlantById with a non-existent id should raise a NotFound error.
  - Input: `{'id': 9999}`
  - Expected: `{'raises': 'NotFoundError'}`

### 🔴 TEST — Tests: backend/api-service/src/services/distributionCenterService.ts
> Ref: §1.1 (modelos de `backend/api-service/src/services/distributionCenterService.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_distributionCenterService.py`

**Casos de prueba (implementar todos):**
- `test_get_all_distribution_centers_returns_list`: distributionCenterService.getAllCenters should return a list of DistributionCenter objects.
  - Expected: `{'type': 'list', 'item_fields': ['id', 'name', 'plant']}`
- `test_get_centers_by_plant_returns_filtered_list`: distributionCenterService.getCentersByPlant with a valid plant should return only centers for that plant.
  - Input: `{'plant': 'Plant A'}`
  - Expected: `{'type': 'list', 'item_fields': ['id', 'name', 'plant']}`
- `test_get_centers_by_plant_with_no_centers_returns_empty_list`: distributionCenterService.getCentersByPlant with a plant that has no centers should return an empty list.
  - Input: `{'plant': 'NonExistentPlant'}`
  - Expected: `{'type': 'list', 'length': 0}`

### 🔴 TEST — Tests: backend/api-service/src/services/kpiService.ts
> Ref: §1.1 (modelos de `backend/api-service/src/services/kpiService.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_kpiService.py`

**Casos de prueba (implementar todos):**
- `test_get_kpi_metrics_returns_all_fields`: kpiService.getKpiMetrics should return a KpiMetrics object with all required fields.
  - Expected: `{'fields': ['dispatched_units', 'completed_orders', 'avg_lead_time_days', 'fulfillment_rate', 'dispatched_units_delta', 'completed_orders_delta', 'avg_lead_time_delta', 'fulfillment_rate_delta']}`
- `test_get_kpi_metrics_with_filters_returns_filtered_metrics`: kpiService.getKpiMetrics with plant and status filters should return filtered KPI metrics.
  - Input: `{'plant': 'Plant A', 'status': 'delivered'}`
  - Expected: `{'fields': ['dispatched_units', 'completed_orders', 'avg_lead_time_days', 'fulfillment_rate', 'dispatched_units_delta', 'completed_orders_delta', 'avg_lead_time_delta', 'fulfillment_rate_delta']}`
- `test_get_kpi_metrics_with_no_data_returns_zeros`: kpiService.getKpiMetrics when there are no orders should return all metrics as zero or null.
  - Expected: `{'dispatched_units': 0, 'completed_orders': 0, 'avg_lead_time_days': 0, 'fulfillment_rate': 0}`

### 🔴 TEST — Tests: backend/api-service/src/services/trendService.ts
> Ref: §1.1 (modelos de `backend/api-service/src/services/trendService.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_trendService.py`

**Casos de prueba (implementar todos):**
- `test_get_trends_returns_trend_data_points_for_all_plants`: Calling get_trends with no plant filter returns a list of TrendDataPoint objects for all plants, each with month and units fields.
  - Input: `{'plant': None}`
  - Expected: `{'data': [{'month': '2024-01', 'units': 100}]}`
- `test_get_trends_with_plant_filter_returns_only_that_plant`: Calling get_trends with a specific plant returns only TrendDataPoint objects for that plant.
  - Input: `{'plant': 'Plant A'}`
  - Expected: `{'data': [{'month': '2024-01', 'units': 50}]}`
- `test_get_trends_with_no_data_returns_empty_list`: Calling get_trends for a plant with no data returns an empty data array.
  - Input: `{'plant': 'Nonexistent Plant'}`
  - Expected: `{'data': []}`

### 🔴 TEST — Tests: backend/api-service/src/services/plantVolumeService.ts
> Ref: §1.1 (modelos de `backend/api-service/src/services/plantVolumeService.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_plantVolumeService.py`

**Casos de prueba (implementar todos):**
- `test_get_plant_volumes_returns_data_for_all_plants_month_period`: Calling get_plant_volumes with period='month' returns PlantVolumeData for all plants for the month.
  - Input: `{'period': 'month'}`
  - Expected: `{'data': [{'plant': 'Plant A', 'units': 120}]}`
- `test_get_plant_volumes_with_invalid_period_returns_default`: Calling get_plant_volumes with an invalid period returns data for the default period (month).
  - Input: `{'period': 'invalid'}`
  - Expected: `{'data': [{'plant': 'Plant A', 'units': 120}]}`
- `test_get_plant_volumes_with_no_data_returns_empty_list`: Calling get_plant_volumes for a period with no data returns an empty data array.
  - Input: `{'period': 'week'}`
  - Expected: `{'data': []}`

### 🔴 TEST — Tests: backend/api-service/src/utils/errorHandler.ts
> Ref: §1.1 (modelos de `backend/api-service/src/utils/errorHandler.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_errorHandler.py`

**Casos de prueba (implementar todos):**
- `test_handle_api_error_returns_api_error_object`: handle_api_error returns an ApiError object with the correct detail message and status code.
  - Input: `{'error': {'message': 'Not found', 'status': 404}}`
  - Expected: `{'status_code': 404, 'body': {'detail': 'Not found'}}`
- `test_handle_api_error_with_missing_message_returns_generic_error`: handle_api_error with missing message returns a generic error detail.
  - Input: `{'error': {'status': 500}}`
  - Expected: `{'status_code': 500, 'body': {'detail': 'Internal server error'}}`
- `test_handle_api_error_with_unexpected_error_type_returns_500`: handle_api_error with an unexpected error type returns status 500 and generic error detail.
  - Input: `{'error': 'random string'}`
  - Expected: `{'status_code': 500, 'body': {'detail': 'Internal server error'}}`

### 🔴 TEST — Tests: backend/api-service/src/utils/validation.ts
> Ref: §1.1 (modelos de `backend/api-service/src/utils/validation.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_validation.py`

**Casos de prueba (implementar todos):**
- `test_validate_order_create_valid_data_passes`: validate_order_create with valid OrderCreate data passes validation and returns parsed object.
  - Input: `{'order': {'plant': 'Plant A', 'destination_center': 'Center 1', 'quantity': 10, 'status': 'pending', 'dispatch_date': '2024-06-01', 'delivery_date': None}}`
  - Expected: `{'valid': True}`
- `test_validate_order_create_missing_required_field_fails`: validate_order_create with missing required field (plant) fails validation and returns error.
  - Input: `{'order': {'destination_center': 'Center 1', 'quantity': 10, 'status': 'pending', 'dispatch_date': '2024-06-01'}}`
  - Expected: `{'valid': False, 'error_field': 'plant'}`
- `test_validate_order_create_invalid_status_fails`: validate_order_create with invalid status value fails validation and returns error.
  - Input: `{'order': {'plant': 'Plant A', 'destination_center': 'Center 1', 'quantity': 10, 'status': 'shipped', 'dispatch_date': '2024-06-01'}}`
  - Expected: `{'valid': False, 'error_field': 'status'}`

### 🔴 TEST — Tests: backend/api-service/src/middleware/logger.ts
> Ref: §1.1 (modelos de `backend/api-service/src/middleware/logger.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_logger.py`

**Casos de prueba (implementar todos):**
- `test_logger_middleware_logs_request_in_json_format`: Logger middleware logs incoming requests in structured JSON format with method, url, and status.
  - Input: `{'method': 'GET', 'url': '/api/orders', 'status': 200}`
  - Expected: `{'log_format': 'json', 'fields': ['method', 'url', 'status']}`
- `test_logger_middleware_handles_missing_fields_gracefully`: Logger middleware does not throw if request fields are missing and logs available information.
  - Input: `{'method': 'POST'}`
  - Expected: `{'log_format': 'json', 'fields': ['method']}`
- `test_logger_middleware_logs_error_responses`: Logger middleware logs error responses (e.g. 400, 500) with correct status and error message.
  - Input: `{'method': 'GET', 'url': '/api/orders', 'status': 500, 'error': 'Internal server error'}`
  - Expected: `{'log_format': 'json', 'fields': ['method', 'url', 'status', 'error']}`

### 🔴 TEST — Tests: backend/api-service/src/middleware/errorMiddleware.ts
> Ref: §1.1 (modelos de `backend/api-service/src/middleware/errorMiddleware.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/api-service/tests/test_errorMiddleware.py`

**Casos de prueba (implementar todos):**
- `test_error_middleware_returns_api_error_on_validation_error`: Error middleware catches validation errors and returns ApiError with status 400 and detail message.
  - Input: `{'error': {'type': 'ValidationError', 'message': 'Invalid input'}}`
  - Expected: `{'status_code': 400, 'body': {'detail': 'Invalid input'}}`
- `test_error_middleware_returns_api_error_on_not_found`: Error middleware catches not found errors and returns ApiError with status 404 and detail message.
  - Input: `{'error': {'type': 'NotFoundError', 'message': 'Order not found'}}`
  - Expected: `{'status_code': 404, 'body': {'detail': 'Order not found'}}`
- `test_error_middleware_returns_500_on_unhandled_error`: Error middleware catches unhandled errors and returns ApiError with status 500 and generic detail.
  - Input: `{'error': {'type': 'UnknownError', 'message': 'Something broke'}}`
  - Expected: `{'status_code': 500, 'body': {'detail': 'Internal server error'}}`

### 🔴 TEST — Tests: frontend/src/main.tsx
> Ref: §1.1 (modelos de `frontend/src/main.tsx`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/main.test.tsx`

**Casos de prueba (implementar todos):**
- `renders App component at root`: main.tsx should render the App component as the root of the SPA
  - Expected: `{'renders': 'App'}`
- `renders without crashing`: main.tsx should mount the application without throwing errors
  - Expected: `{'no_errors': True}`
- `applies global styles from index.css`: main.tsx should ensure global styles from index.css are applied to the document
  - Expected: `{'global_styles_applied': True}`

### 🔴 TEST — Tests: frontend/src/App.tsx
> Ref: §1.1 (modelos de `frontend/src/App.tsx`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/App.test.tsx`

**Casos de prueba (implementar todos):**
- `renders children and app shell layout`: App.tsx should render its children and the main app shell layout
  - Expected: `{'renders_app_shell': True}`
- `provides theme context to children`: App.tsx should provide theme context (light/dark) to all child components
  - Expected: `{'theme_context_available': True}`
- `provides toast context to children`: App.tsx should provide toast context to all child components
  - Expected: `{'toast_context_available': True}`
- `renders toast provider and displays toasts`: App.tsx should render the toast provider and allow toasts to be displayed
  - Input: `{'show_toast': {'message': 'Test toast', 'variant': 'success'}}`
  - Expected: `{'toast_displayed': True, 'toast_message': 'Test toast'}`
- `renders error banner on API error`: App.tsx should render ErrorBanner component when an ApiError is present in state
  - Input: `{'api_error': {'detail': 'Something went wrong'}}`
  - Expected: `{'error_banner_displayed': True, 'error_message': 'Something went wrong'}`

### 🔴 TEST — Tests: frontend/src/index.css
> Ref: §1.1 (modelos de `frontend/src/index.css`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/index_css.test.ts`

**Casos de prueba (implementar todos):**
- `applies CSS resets and base typography`: index.css should apply CSS resets and base typography styles to the document
  - Expected: `{'css_resets_applied': True, 'base_typography_applied': True}`
- `imports Inter font`: index.css should import the Inter font for use in the application
  - Expected: `{'font_imported': 'Inter'}`
- `applies global color and background styles`: index.css should set global color and background styles according to design tokens
  - Expected: `{'global_colors_applied': True}`

### 🔴 TEST — Tests: frontend/src/styles/tokens.ts
> Ref: §1.1 (modelos de `frontend/src/styles/tokens.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/styles_tokens.test.ts`

**Casos de prueba (implementar todos):**
- `exports all required design tokens`: tokens.ts should export all required design tokens (colors, typography, spacing, radius, shadows, chart_colors, etc.) as specified in the UI/UX contract
  - Expected: `{'exports': ['colors', 'typography', 'spacing', 'radius', 'shadows', 'chart_colors']}`
- `color tokens match UI/UX contract values`: tokens.ts color values should match those specified in the UI/UX contract
  - Expected: `{'color_values_match_contract': True}`
- `throws error or warns on missing required token`: tokens.ts should throw or warn if a required design token is missing
  - Input: `{'missing_token': 'colors.primary'}`
  - Expected: `{'error_or_warning': True}`

### 🔴 TEST — Tests: frontend/src/types/index.ts
> Ref: §1.1 (modelos de `frontend/src/types/index.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/types_index.test.ts`

**Casos de prueba (implementar todos):**
- `exports all shared types/interfaces`: index.ts should export all shared types/interfaces exactly as defined in SPEC.md (Order, OrderCreate, Plant, DistributionCenter, KpiMetrics, TrendDataPoint, PlantVolumeData, ApiError, OrderStatus)
  - Expected: `{'exports': ['Order', 'OrderCreate', 'Plant', 'DistributionCenter', 'KpiMetrics', 'TrendDataPoint', 'PlantVolumeData', 'ApiError', 'OrderStatus']}`
- `Order interface fields match contract`: Order interface in index.ts should have all fields with correct types as specified in SPEC.md
  - Expected: `{'fields': ['id', 'plant', 'destination_center', 'quantity', 'status', 'dispatch_date', 'delivery_date', 'created_at', 'updated_at'], 'types_match_contract': True}`
- `ApiError interface has required detail field`: ApiError interface should have a required 'detail' field of type string
  - Expected: `{'fields': [{'name': 'detail', 'type': 'string'}]}`

### 🔴 TEST — Tests: frontend/src/hooks/useTheme.ts
> Ref: §1.1 (modelos de `frontend/src/hooks/useTheme.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/hooks_useTheme.test.ts`

**Casos de prueba (implementar todos):**
- `returns current theme and toggle function`: useTheme should return the current theme ('light' or 'dark') and a toggleTheme function
  - Expected: `{'theme': ['light', 'dark'], 'toggleTheme': 'function'}`
- `toggles theme between light and dark`: toggleTheme should switch the theme between 'light' and 'dark' modes
  - Input: `{'initial_theme': 'light'}`
  - Expected: `{'theme_after_toggle': 'dark'}`
- `persists theme selection to localStorage`: useTheme should persist the selected theme to localStorage and restore it on reload
  - Input: `{'set_theme': 'dark'}`
  - Expected: `{'localStorage.theme': 'dark'}`
- `defaults to system preference if no theme in localStorage`: useTheme should default to system color scheme if no theme is set in localStorage
  - Input: `{'localStorage.theme': None, 'system_prefers': 'dark'}`
  - Expected: `{'theme': 'dark'}`

### 🔴 TEST — Tests: frontend/src/hooks/useToast.ts
> Ref: §1.1 (modelos de `frontend/src/hooks/useToast.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/hooks_useToast.test.ts`

**Casos de prueba (implementar todos):**
- `shows toast with correct message and variant`: useToast should show a toast with the provided message and variant (success, error, info)
  - Input: `{'show': {'message': 'Test toast', 'variant': 'success'}}`
  - Expected: `{'toast_visible': True, 'toast_message': 'Test toast', 'toast_variant': 'success'}`
- `hides toast when hide is called`: useToast should hide the toast when hide is called
  - Input: `{'show': {'message': 'Test toast'}, 'hide': True}`
  - Expected: `{'toast_visible': False}`
- `auto-dismisses toast after 5 seconds`: useToast should automatically dismiss the toast after 5 seconds
  - Input: `{'show': {'message': 'Auto-dismiss'}}`
  - Expected: `{'toast_visible_after_5s': False}`
- `handles multiple toasts in sequence`: useToast should handle showing multiple toasts in sequence without overlap
  - Input: `{'show_sequence': [{'message': 'First'}, {'message': 'Second'}]}`
  - Expected: `{'toast_sequence': ['First', 'Second']}`

### 🔴 TEST — Tests: frontend/src/components/ui/Toast.tsx
> Ref: §1.1 (modelos de `frontend/src/components/ui/Toast.tsx`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/components_ui_Toast.test.tsx`

**Casos de prueba (implementar todos):**
- `renders toast with correct message and variant`: Toast component should render with the correct message and variant (success, error, info)
  - Input: `{'message': 'Toast message', 'variant': 'error'}`
  - Expected: `{'toast_displayed': True, 'toast_message': 'Toast message', 'toast_variant': 'error'}`
- `auto-dismisses after 5 seconds`: Toast component should auto-dismiss itself after 5 seconds
  - Input: `{'message': 'Auto-dismiss'}`
  - Expected: `{'toast_visible_after_5s': False}`
- `calls onClose when dismissed manually`: Toast component should call the onClose callback when dismissed by user action
  - Input: `{'message': 'Dismiss me', 'onClose': 'mockFunction'}`
  - Expected: `{'onClose_called': True}`
- `renders correct icon for each variant`: Toast component should render the correct icon for each variant (success, error, info)
  - Input: `{'variant': 'info'}`
  - Expected: `{'icon_displayed': 'info'}`

### 🔴 TEST — Tests: frontend/src/components/ui/ErrorBanner.tsx
> Ref: §1.1 (modelos de `frontend/src/components/ui/ErrorBanner.tsx`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/components_ui_ErrorBanner.test.tsx`

**Casos de prueba (implementar todos):**
- `renders error message from ApiError`: ErrorBanner should display the error message from an ApiError object
  - Input: `{'apiError': {'detail': 'API is down'}}`
  - Expected: `{'error_message_displayed': 'API is down'}`
- `renders retry button`: ErrorBanner should render a retry button when provided with a retry handler
  - Input: `{'onRetry': 'mockFunction'}`
  - Expected: `{'retry_button_displayed': True}`
- `calls onRetry when retry button is clicked`: ErrorBanner should call the onRetry handler when the retry button is clicked
  - Input: `{'onRetry': 'mockFunction'}`
  - Expected: `{'onRetry_called': True}`
- `does not render retry button if onRetry is not provided`: ErrorBanner should not render a retry button if no onRetry handler is provided
  - Input: `{'onRetry': None}`
  - Expected: `{'retry_button_displayed': False}`

### 🟢 PROD — Backend API Service — REST endpoints, business logic, WebSocket (1/3)
> Implement the complete backend API service (Node.js + Express + TypeScript) as per SPEC.md §3. Expose all endpoints for orders, plants, distribution centers, KPIs, trends, plant volumes, and real-time order events via WebSocket. Includes validation, error handling, logging, DB access, and seed logic.
**Archivos:**
  - `backend/api-service/src/index.ts`  
  - `backend/api-service/src/app.ts`  
  - `backend/api-service/src/routes/orders.ts`  
  - `backend/api-service/src/routes/plants.ts`  
  - `backend/api-service/src/routes/distributionCenters.ts`  
  - `backend/api-service/src/routes/kpis.ts`  
  - `backend/api-service/src/routes/trends.ts`  
  - `backend/api-service/src/routes/plantVolumes.ts`  
  - `backend/api-service/src/ws/websocketServer.ts`  
  - `backend/api-service/src/db/index.ts`  
  - `backend/api-service/src/db/redis.ts`  
  - `backend/api-service/src/models/order.ts`


### 🟢 PROD — Backend API Service — REST endpoints, business logic, WebSocket (2/3)
> Implement the complete backend API service (Node.js + Express + TypeScript) as per SPEC.md §3. Expose all endpoints for orders, plants, distribution centers, KPIs, trends, plant volumes, and real-time order events via WebSocket. Includes validation, error handling, logging, DB access, and seed logic.
**Archivos:**
  - `backend/api-service/src/models/plant.ts`  
  - `backend/api-service/src/models/distributionCenter.ts`  
  - `backend/api-service/src/controllers/ordersController.ts`  
  - `backend/api-service/src/controllers/plantsController.ts`  
  - `backend/api-service/src/controllers/distributionCentersController.ts`  
  - `backend/api-service/src/controllers/kpisController.ts`  
  - `backend/api-service/src/controllers/trendsController.ts`  
  - `backend/api-service/src/controllers/plantVolumesController.ts`  
  - `backend/api-service/src/services/orderService.ts`  
  - `backend/api-service/src/services/plantService.ts`  
  - `backend/api-service/src/services/distributionCenterService.ts`  
  - `backend/api-service/src/services/kpiService.ts`


### 🟢 PROD — Backend API Service — REST endpoints, business logic, WebSocket (3/3)
> Implement the complete backend API service (Node.js + Express + TypeScript) as per SPEC.md §3. Expose all endpoints for orders, plants, distribution centers, KPIs, trends, plant volumes, and real-time order events via WebSocket. Includes validation, error handling, logging, DB access, and seed logic.
**Archivos:**
  - `backend/api-service/src/services/trendService.ts`  
  - `backend/api-service/src/services/plantVolumeService.ts`  
  - `backend/api-service/src/utils/errorHandler.ts`  
  - `backend/api-service/src/utils/validation.ts`  
  - `backend/api-service/src/middleware/logger.ts`  
  - `backend/api-service/src/middleware/errorMiddleware.ts`  
  - `backend/api-service/package.json`  
  - `backend/api-service/tsconfig.json`  
  - `backend/api-service/README.md`  
  - `backend/api-service/start.sh`


### 🟢 PROD — Frontend SPA — App shell, design tokens, layout, theme, state
> Implement the core frontend SPA structure, global styles, design tokens, theme management (light/dark), and app shell. Includes: main entry, App root, global CSS, design tokens, theme hook, and state management for theme/toast.
**Archivos:**
  - `frontend/src/main.tsx`  
  - `frontend/src/App.tsx`  
  - `frontend/src/index.css`  
  - `frontend/src/styles/tokens.ts`  
  - `frontend/src/types/index.ts`  
  - `frontend/src/hooks/useTheme.ts`  
  - `frontend/src/hooks/useToast.ts`  
  - `frontend/src/components/ui/Toast.tsx`  
  - `frontend/src/components/ui/ErrorBanner.tsx`


## Wave 3

### 🔴 TEST — Tests: frontend/src/components/ui/Header.tsx
> Ref: §1.1 (modelos de `frontend/src/components/ui/Header.tsx`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/components/ui/Header.test.tsx`

**Casos de prueba (implementar todos):**
- `renders logo, subtitle, and theme toggle`: Header displays the logo, subtitle, and a theme toggle button (sol/luna icons) as per Figma/UI contract.
  - Expected: `{'elements': ['logo', 'subtitle', 'theme-toggle-button'], 'icons': ['sol', 'luna']}`
- `applies correct background per theme`: Header background color changes according to the selected theme (light/dark) using design tokens.
  - Input: `{'theme': 'dark'}`
  - Expected: `{'background': 'dark-theme-background'}`
- `theme toggle switches between light and dark`: Clicking the theme toggle button switches the theme between light and dark, updating the icon and background.
  - Input: `{'initialTheme': 'light'}`
  - Expected: `{'themeAfterToggle': 'dark', 'iconAfterToggle': 'luna'}`
- `is responsive on mobile and desktop`: Header layout adapts responsively to mobile and desktop viewport sizes.
  - Input: `{'viewport': 'mobile'}`
  - Expected: `{'layout': 'mobile'}`

### 🔴 TEST — Tests: frontend/src/components/ui/FilterBar.tsx
> Ref: §1.1 (modelos de `frontend/src/components/ui/FilterBar.tsx`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/components/ui/FilterBar.test.tsx`

**Casos de prueba (implementar todos):**
- `renders two selects with dynamic options`: FilterBar displays two select components for 'planta' and 'estado', with options populated from API data.
  - Input: `{'plants': [{'id': 1, 'name': 'Plant A'}], 'statuses': ['delivered', 'pending']}`
  - Expected: `{'selects': [{'label': 'Planta', 'options': ['Plant A']}, {'label': 'Estado', 'options': ['delivered', 'pending']}]}`
- `shows badge with last update timestamp`: FilterBar displays a badge showing the last update time in a human-readable format.
  - Input: `{'lastUpdate': '2024-06-01T12:00:00Z'}`
  - Expected: `{'badgeText': 'Actualizado hace X minutos'}`
- `selecting a plant triggers filter callback`: Selecting a plant from the dropdown calls the onFilterChange callback with the correct plant value.
  - Input: `{'selectedPlant': 'Plant A'}`
  - Expected: `{'callbackCalledWith': {'plant': 'Plant A'}}`
- `handles empty options gracefully`: FilterBar renders with empty selects and disables them if no options are available from the API.
  - Input: `{'plants': [], 'statuses': []}`
  - Expected: `{'selectsDisabled': True}`

### 🔴 TEST — Tests: frontend/src/components/ui/KpiCard.tsx
> Ref: §1.1 (modelos de `frontend/src/components/ui/KpiCard.tsx`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/components/ui/KpiCard.test.tsx`

**Casos de prueba (implementar todos):**
- `renders KPI value, label, icon, and delta`: KpiCard displays the Lucide icon, KPI value, label, and delta as per the KpiMetrics contract.
  - Input: `{'icon': 'Truck', 'value': 1200, 'label': 'Unidades despachadas', 'delta': 5}`
  - Expected: `{'elements': ['icon', 'value', 'label', 'delta']}`
- `shows loading skeleton when loading is true`: KpiCard displays a loading skeleton instead of KPI data when loading prop is true.
  - Input: `{'loading': True}`
  - Expected: `{'showsSkeleton': True}`
- `renders negative delta with correct color`: KpiCard displays negative delta values in red (semantic color) and positive in green.
  - Input: `{'delta': -3}`
  - Expected: `{'deltaColor': 'red'}`
- `handles missing delta gracefully`: KpiCard does not render the delta badge if the delta prop is undefined or null.
  - Input: `{'delta': None}`
  - Expected: `{'deltaRendered': False}`

### 🔴 TEST — Tests: frontend/src/components/ui/TrendChart.tsx
> Ref: §1.1 (modelos de `frontend/src/components/ui/TrendChart.tsx`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/components/ui/TrendChart.test.tsx`

**Casos de prueba (implementar todos):**
- `renders line chart with monthly trend data`: TrendChart renders a Recharts LineChart with data points for each month from TrendDataPoint[].
  - Input: `{'data': [{'month': '2024-01', 'units': 100}, {'month': '2024-02', 'units': 120}]}`
  - Expected: `{'chartType': 'LineChart', 'dataPoints': 2}`
- `shows tooltip and legend on hover`: TrendChart displays a tooltip with month and units, and a legend, when hovering over a data point.
  - Input: `{'hoveredMonth': '2024-01'}`
  - Expected: `{'tooltipVisible': True, 'legendVisible': True}`
- `renders delta badge with correct value`: TrendChart displays a badge showing the delta value from KpiMetrics.dispatched_units_delta.
  - Input: `{'delta': 8}`
  - Expected: `{'badgeText': '+8%'}`
- `handles empty data gracefully`: TrendChart renders an empty state or placeholder when data is an empty array.
  - Input: `{'data': []}`
  - Expected: `{'showsEmptyState': True}`

### 🔴 TEST — Tests: frontend/src/components/ui/PlantChart.tsx
> Ref: §1.1 (modelos de `frontend/src/components/ui/PlantChart.tsx`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/components/ui/PlantChart.test.tsx`

**Casos de prueba (implementar todos):**
- `renders bar chart with plant volume data`: PlantChart renders a Recharts BarChart with bars for each plant from PlantVolumeData[].
  - Input: `{'data': [{'plant': 'Plant A', 'units': 300}, {'plant': 'Plant B', 'units': 500}]}`
  - Expected: `{'chartType': 'BarChart', 'bars': 2}`
- `shows tooltip with plant and units on hover`: PlantChart displays a tooltip showing plant name and units when hovering over a bar.
  - Input: `{'hoveredPlant': 'Plant A'}`
  - Expected: `{'tooltipVisible': True, 'tooltipContent': {'plant': 'Plant A', 'units': 300}}`
- `renders colored bars per plant`: Each bar in PlantChart is colored according to the plant, using design tokens.
  - Input: `{'data': [{'plant': 'Plant A', 'units': 300}]}`
  - Expected: `{'barColor': 'token-color-for-Plant-A'}`
- `handles empty data gracefully`: PlantChart renders an empty state or placeholder when data is an empty array.
  - Input: `{'data': []}`
  - Expected: `{'showsEmptyState': True}`

### 🔴 TEST — Tests: frontend/src/hooks/usePlants.ts
> Ref: §1.1 (modelos de `frontend/src/hooks/usePlants.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/hooks/usePlants.test.tsx`

**Casos de prueba (implementar todos):**
- `fetches plant list from /api/plants and returns data`: usePlants hook fetches plant list from /api/plants and returns the plants array.
  - Expected: `{'fetchUrl': '/api/plants', 'dataShape': {'plants': [{'id': 1, 'name': 'Plant A'}]}}`
- `returns loading true while fetching`: usePlants hook sets loading to true while the API request is in progress.
  - Input: `{'fetching': True}`
  - Expected: `{'loading': True}`
- `returns error when API returns 4xx/5xx`: usePlants hook sets error with ApiError.detail when the API returns an error response.
  - Input: `{'apiError': {'detail': 'Internal Server Error'}, 'status': 500}`
  - Expected: `{'error': 'Internal Server Error'}`
- `returns empty array if API returns no plants`: usePlants hook returns an empty array if the API response contains no plants.
  - Input: `{'apiResponse': {'plants': []}}`
  - Expected: `{'plants': []}`

### 🔴 TEST — Tests: frontend/src/hooks/useKpis.ts
> Ref: §1.1 (modelos de `frontend/src/hooks/useKpis.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/hooks/useKpis.test.tsx`

**Casos de prueba (implementar todos):**
- `fetches KPI metrics from /api/kpis and returns data`: useKpis hook fetches KPI metrics from /api/kpis and returns a KpiMetrics object.
  - Expected: `{'fetchUrl': '/api/kpis', 'dataShape': {'dispatched_units': 1000, 'completed_orders': 50, 'avg_lead_time_days': 2.5, 'fulfillment_rate': 98, 'dispatched_units_delta': 5, 'completed_orders_delta': 2, 'avg_lead_time_delta': -1, 'fulfillment_rate_delta': 1}}`
- `returns loading true while fetching`: useKpis hook sets loading to true while the API request is in progress.
  - Input: `{'fetching': True}`
  - Expected: `{'loading': True}`
- `returns error when API returns 4xx/5xx`: useKpis hook sets error with ApiError.detail when the API returns an error response.
  - Input: `{'apiError': {'detail': 'Unauthorized'}, 'status': 401}`
  - Expected: `{'error': 'Unauthorized'}`
- `handles missing fields in API response`: useKpis hook returns default values or error if required fields are missing from the API response.
  - Input: `{'apiResponse': {}}`
  - Expected: `{'error': 'Missing KPI fields'}`

### 🔴 TEST — Tests: frontend/src/hooks/useTrendChart.ts
> Ref: §1.1 (modelos de `frontend/src/hooks/useTrendChart.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/hooks/useTrendChart.test.tsx`

**Casos de prueba (implementar todos):**
- `fetches trend data from /api/trends and returns data`: useTrendChart hook fetches trend data from /api/trends and returns an array of TrendDataPoint.
  - Expected: `{'fetchUrl': '/api/trends', 'dataShape': {'data': [{'month': '2024-01', 'units': 100}]}}`
- `returns loading true while fetching`: useTrendChart hook sets loading to true while the API request is in progress.
  - Input: `{'fetching': True}`
  - Expected: `{'loading': True}`
- `returns error when API returns 4xx/5xx`: useTrendChart hook sets error with ApiError.detail when the API returns an error response.
  - Input: `{'apiError': {'detail': 'Not Found'}, 'status': 404}`
  - Expected: `{'error': 'Not Found'}`
- `returns empty array if API returns no data`: useTrendChart hook returns an empty array if the API response contains no data.
  - Input: `{'apiResponse': {'data': []}}`
  - Expected: `{'data': []}`

### 🔴 TEST — Tests: frontend/src/hooks/usePlantChart.ts
> Ref: §1.1 (modelos de `frontend/src/hooks/usePlantChart.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/hooks/usePlantChart.test.tsx`

**Casos de prueba (implementar todos):**
- `fetches plant volume data from /api/plant-volumes and returns data`: usePlantChart hook fetches plant volume data from /api/plant-volumes and returns an array of PlantVolumeData.
  - Expected: `{'fetchUrl': '/api/plant-volumes', 'dataShape': {'data': [{'plant': 'Plant A', 'units': 300}]}}`
- `returns loading true while fetching`: usePlantChart hook sets loading to true while the API request is in progress.
  - Input: `{'fetching': True}`
  - Expected: `{'loading': True}`
- `returns error when API returns 4xx/5xx`: usePlantChart hook sets error with ApiError.detail when the API returns an error response.
  - Input: `{'apiError': {'detail': 'Service Unavailable'}, 'status': 503}`
  - Expected: `{'error': 'Service Unavailable'}`
- `returns empty array if API returns no data`: usePlantChart hook returns an empty array if the API response contains no data.
  - Input: `{'apiResponse': {'data': []}}`
  - Expected: `{'data': []}`

### 🔴 TEST — Tests: frontend/src/components/ui/Select.tsx
> Ref: §1.1 (modelos de `frontend/src/components/ui/Select.tsx`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/components/ui/Select.test.tsx`

**Casos de prueba (implementar todos):**
- `renders select with label, placeholder, and chevron icon`: Select component displays the provided label, placeholder, and a chevron icon.
  - Input: `{'label': 'Planta', 'placeholder': 'Seleccione planta'}`
  - Expected: `{'elements': ['label', 'placeholder', 'chevron-icon']}`
- `calls onChange with selected value`: Select component calls the onChange callback with the selected option value.
  - Input: `{'options': ['A', 'B'], 'selected': 'B'}`
  - Expected: `{'callbackCalledWith': 'B'}`
- `disables select when disabled prop is true`: Select component is disabled and not interactive when the disabled prop is set to true.
  - Input: `{'disabled': True}`
  - Expected: `{'disabled': True}`
- `renders empty state when options are empty`: Select component displays an empty state or placeholder when options array is empty.
  - Input: `{'options': []}`
  - Expected: `{'showsEmptyState': True}`

### 🔴 TEST — Tests: frontend/src/components/ui/Badge.tsx
> Ref: §1.1 (modelos de `frontend/src/components/ui/Badge.tsx`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/components/ui/Badge.test.tsx`

**Casos de prueba (implementar todos):**
- `renders badge with correct status and semantic color`: Badge component displays the correct status text and applies the semantic color for each OrderStatus value.
  - Input: `{'status': 'delivered'}`
  - Expected: `{'text': 'delivered', 'color': 'semantic-green'}`
- `renders badge for all OrderStatus values`: Badge component renders correctly for 'delivered', 'in_transit', 'pending', and 'cancelled' statuses.
  - Input: `{'status': 'cancelled'}`
  - Expected: `{'text': 'cancelled', 'color': 'semantic-red'}`
- `handles invalid status gracefully`: Badge component renders a default or error state if an invalid status is provided.
  - Input: `{'status': 'unknown'}`
  - Expected: `{'text': 'unknown', 'color': 'default'}`

### 🔴 TEST — Tests: frontend/src/components/ui/OrdersTable.tsx
> Ref: §1.1 (modelos de `frontend/src/components/ui/OrdersTable.tsx`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/components/ui/OrdersTable.test.tsx`

**Casos de prueba (implementar todos):**
- `renders paginated orders table with correct columns and data`: OrdersTable displays a paginated table with columns Planta, Centro Destino, Cantidad, Estado, Fecha Despacho, Fecha Entrega, and renders order data as per the Order interface.
- `displays status badges with correct color for each OrderStatus`: OrdersTable renders a colored badge for each status: delivered, in_transit, pending, cancelled.
- `renders alternate row colors for better readability`: OrdersTable applies alternate background colors to even and odd rows.
- `shows pagination controls and handles page change`: OrdersTable displays pagination controls and calls onPageChange when a new page is selected.
- `displays empty state when there are no orders`: OrdersTable shows an empty state message when the orders array is empty.

### 🔴 TEST — Tests: frontend/src/components/ui/OrderForm.tsx
> Ref: §1.1 (modelos de `frontend/src/components/ui/OrderForm.tsx`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/components/ui/OrderForm.test.tsx`

**Casos de prueba (implementar todos):**
- `submits valid order and calls onSubmit with correct payload`: OrderForm validates all fields and calls onSubmit with a valid OrderCreate object when the form is submitted.
- `shows validation errors for missing required fields`: OrderForm displays validation errors when required fields (plant, destination_center, quantity, status, dispatch_date) are missing.
- `shows error for invalid quantity (non-numeric or negative)`: OrderForm displays an error if quantity is not a positive number.
- `shows API error message on backend validation failure`: OrderForm displays the ApiError.detail message if the backend returns a 400/422 error.
- `disables submit button while submitting`: OrderForm disables the submit button when the form is submitting.

### 🔴 TEST — Tests: frontend/src/hooks/useOrders.ts
> Ref: §1.1 (modelos de `frontend/src/hooks/useOrders.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/hooks/useOrders.test.ts`

**Casos de prueba (implementar todos):**
- `fetches orders list with filters and pagination`: useOrders fetches orders from /api/orders with plant, status, page, and page_size query params and returns orders, total, page, and page_size.
- `creates new order and updates orders list`: useOrders calls POST /api/orders with OrderCreate payload, receives Order, and updates the orders list.
- `handles API error and exposes error state`: useOrders sets error state when the API returns a 4xx/5xx error with ApiError.detail.
- `sets loading state while fetching orders`: useOrders sets loading=true while fetching orders and loading=false after response.
- `handles empty orders response`: useOrders returns an empty orders array and total=0 when API returns no orders.

### 🔴 TEST — Tests: frontend/src/hooks/useDistributionCenters.ts
> Ref: §1.1 (modelos de `frontend/src/hooks/useDistributionCenters.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/hooks/useDistributionCenters.test.ts`

**Casos de prueba (implementar todos):**
- `fetches distribution centers for a given plant`: useDistributionCenters fetches centers from /api/distribution-centers?plant=Planta A and returns centers array.
- `Centro 1`: useDistributionCenters fetches all centers from /api/distribution-centers when plant is undefined.
- `Centro 1`: useDistributionCenters sets error state when the API returns a 4xx/5xx error with ApiError.detail.
- `fetches all distribution centers when no plant is specified`: useDistributionCenters sets loading=true while fetching and loading=false after response.
- `Centro 1`: useDistributionCenters returns an empty centers array when API returns centers: [].

### 🔴 TEST — Tests: frontend/src/utils/api.ts
> Ref: §1.1 (modelos de `frontend/src/utils/api.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/utils/api.test.ts`

**Casos de prueba (implementar todos):**
- `Centro 2`: api.get('/api/orders') returns the parsed JSON response with orders, total, page, and page_size.
- `Centro 1`: api.post('/api/orders', payload) sends OrderCreate and returns the created Order.
- `Centro 2`: api.get('/api/orders') throws an error with ApiError.detail when API returns 4xx/5xx.
- `handles API error and exposes error state`: api.delete('/api/orders/1') returns { success: true } on 204 response.
- `sets loading state while fetching centers`: api.get('/api/orders') throws a generic error when network fails.

### 🔴 TEST — Tests: frontend/src/utils/format.ts
> Ref: §1.1 (modelos de `frontend/src/utils/format.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/utils/format.test.ts`

**Casos de prueba (implementar todos):**
- `returns empty array when API returns no centers`: formatDate('2024-06-01') returns '01/06/2024' (DD/MM/YYYY).
- `makes GET request to /api/orders and returns parsed response`: formatNumber(1234567) returns '1,234,567'.
- `makes POST request to /api/orders with OrderCreate payload`: formatStatus('in_transit') returns 'En tránsito'.
- `handles API error and throws with ApiError.detail`: formatDate(null) or formatDate('invalid') returns ''.
- `makes DELETE request to /api/orders/:id and returns success`: formatDate(null, { empty: '-' }) returns '-'.

### 🔴 TEST — Tests: frontend/src/utils/websocket.ts
> Ref: §1.1 (modelos de `frontend/src/utils/websocket.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/utils/websocket.test.ts`

**Casos de prueba (implementar todos):**
- `handles network error and throws generic error`: websocket client connects to ws://<host>/ws/orders and receives an order_created event with Order payload.
- `formats ISO 8601 date to human-readable string`: websocket client receives order_updated and order_deleted events and passes correct Order payload.
- `formats number with thousands separator`: websocket client attempts to reconnect if the connection is closed or an error occurs.
- `formats status label for OrderStatus`: websocket client ignores or logs error if event payload is missing required fields.
- `returns empty string for null or invalid date`: websocket client closes the connection when close() is called.

### 🔴 TEST — Tests: frontend/src/components/ui/PrimaryButton.tsx
> Ref: §1.1 (modelos de `frontend/src/components/ui/PrimaryButton.tsx`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/components/ui/PrimaryButton.test.tsx`

**Casos de prueba (implementar todos):**
- `formats null delivery_date as '-'`: PrimaryButton renders with the provided label and applies primary styling tokens.
- `connects to WebSocket and receives order_created event`: PrimaryButton calls the onClick handler when the button is clicked.
- `handles order_updated and order_deleted events`: PrimaryButton is disabled and does not call onClick when disabled prop is true.
- `reconnects on WebSocket close or error`: PrimaryButton applies hover styling tokens when hovered.
- `handles malformed event payload gracefully`: PrimaryButton shows a loading spinner and disables the button when loading is true.

### 🟢 PROD — Frontend SPA — Header, FilterBar, KPI Cards, Charts
> Implement the dashboard header, filter bar, KPI cards, trend chart, and plant chart as per Figma/UI contract. All components must use tokens, be responsive, and consume backend APIs via hooks.
**Archivos:**
  - `frontend/src/components/ui/Header.tsx`  
  - `frontend/src/components/ui/FilterBar.tsx`  
  - `frontend/src/components/ui/KpiCard.tsx`  
  - `frontend/src/components/ui/TrendChart.tsx`  
  - `frontend/src/components/ui/PlantChart.tsx`  
  - `frontend/src/hooks/usePlants.ts`  
  - `frontend/src/hooks/useKpis.ts`  
  - `frontend/src/hooks/useTrendChart.ts`  
  - `frontend/src/hooks/usePlantChart.ts`  
  - `frontend/src/components/ui/Select.tsx`  
  - `frontend/src/components/ui/Badge.tsx`


### 🟢 PROD — Frontend SPA — Orders Table, Order Form, PrimaryButton, WebSocket
> Implement the orders table (paginated, badges, alternate rows), order creation form (modal/inline), and primary button. Integrate with backend for CRUD, validation, and real-time updates via WebSocket.
**Archivos:**
  - `frontend/src/components/ui/OrdersTable.tsx`  
  - `frontend/src/components/ui/OrderForm.tsx`  
  - `frontend/src/hooks/useOrders.ts`  
  - `frontend/src/hooks/useDistributionCenters.ts`  
  - `frontend/src/utils/api.ts`  
  - `frontend/src/utils/format.ts`  
  - `frontend/src/utils/websocket.ts`  
  - `frontend/src/components/ui/PrimaryButton.tsx`


## Wave 4

### 🔴 TEST — Tests: frontend/src/pages/Dashboard.tsx
> Ref: §1.1 (modelos de `frontend/src/pages/Dashboard.tsx`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/src/tests/Dashboard.test.tsx`

**Casos de prueba (implementar todos):**
- `renders_dashboard_layout_with_all_components_on_desktop`: Dashboard page renders header, filter bar, KPI cards, charts, orders table, order form, error banner, and toast in correct desktop layout per Figma.
  - Input: `{'viewport': 'desktop', 'apiResponses': {'/api/plants': {'plants': [{'id': 1, 'name': 'Plant A'}]}, '/api/distribution-centers': {'centers': [{'id': 1, 'name': 'DC 1', 'plant': 'Plant A'}]}, '/api/kpis': {'dispatched_units': 1000, 'completed_orders': 50, 'avg_lead_time_days': 2.5, 'fulfillment_rate': 98, 'dispatched_units_delta': 5, 'completed_orders_delta': 2, 'avg_lead_time_delta': -10, 'fulfillment_rate_delta': 1}, '/api/trends': {'data': [{'month': '2024-01', 'units': 500}]}, '/api/plant-volumes': {'data': [{'plant': 'Plant A', 'units': 1000}]}, '/api/orders': {'orders': [], 'total': 0, 'page': 1, 'page_size': 25}}}`
  - Expected: `{'components': ['Header', 'FilterBar', 'KpiCards', 'TrendChart', 'PlantChart', 'OrdersTable', 'OrderForm', 'ErrorBanner', 'Toast'], 'layout': 'matches Figma desktop grid'}`
- `renders_dashboard_layout_responsive_on_mobile`: Dashboard page adapts layout for mobile viewport, stacking components vertically and ensuring all are visible and usable.
  - Input: `{'viewport': 'mobile', 'apiResponses': {'/api/plants': {'plants': [{'id': 1, 'name': 'Plant A'}]}, '/api/distribution-centers': {'centers': [{'id': 1, 'name': 'DC 1', 'plant': 'Plant A'}]}, '/api/kpis': {'dispatched_units': 1000, 'completed_orders': 50, 'avg_lead_time_days': 2.5, 'fulfillment_rate': 98, 'dispatched_units_delta': 5, 'completed_orders_delta': 2, 'avg_lead_time_delta': -10, 'fulfillment_rate_delta': 1}, '/api/trends': {'data': [{'month': '2024-01', 'units': 500}]}, '/api/plant-volumes': {'data': [{'plant': 'Plant A', 'units': 1000}]}, '/api/orders': {'orders': [], 'total': 0, 'page': 1, 'page_size': 25}}}`
  - Expected: `{'components': ['Header', 'FilterBar', 'KpiCards', 'TrendChart', 'PlantChart', 'OrdersTable', 'OrderForm', 'ErrorBanner', 'Toast'], 'layout': 'matches Figma mobile grid'}`
- `shows_error_banner_on_api_failure`: If any API call fails with a 500 error and ApiError response, the error banner displays the error detail message.
  - Input: `{'viewport': 'desktop', 'apiResponses': {'/api/kpis': {'status': 500, 'body': {'detail': 'Internal Server Error'}}}}`
  - Expected: `{'component': 'ErrorBanner', 'text': 'Internal Server Error'}`
- `displays_toast_on_successful_order_creation`: Submitting a valid order via the order form triggers a POST /api/orders, and on 201 response, a success toast is shown.
  - Input: `{'orderForm': {'plant': 'Plant A', 'destination_center': 'DC 1', 'quantity': 100, 'status': 'pending', 'dispatch_date': '2024-06-01'}, 'apiResponses': {'/api/orders': {'method': 'POST', 'status': 201, 'body': {'id': 123, 'plant': 'Plant A', 'destination_center': 'DC 1', 'quantity': 100, 'status': 'pending', 'dispatch_date': '2024-06-01', 'created_at': '2024-05-01T12:00:00Z', 'updated_at': '2024-05-01T12:00:00Z'}}}}`
  - Expected: `{'component': 'Toast', 'type': 'success', 'text': 'Order created successfully'}`
- `shows_validation_error_on_invalid_order_form_submission`: Submitting the order form with missing required fields (e.g. quantity) displays validation errors and does not call the API.
  - Input: `{'orderForm': {'plant': 'Plant A', 'destination_center': 'DC 1', 'quantity': '', 'status': 'pending', 'dispatch_date': '2024-06-01'}}`
  - Expected: `{'component': 'OrderForm', 'validationErrors': ['Quantity is required'], 'apiCalled': False}`
- `updates_orders_table_and_kpi_cards_on_websocket_order_created_event`: When a WebSocket 'order_created' event is received, the orders table and KPI cards update to reflect the new order and metrics.
  - Input: `{'websocketEvent': {'type': 'order_created', 'order': {'id': 124, 'plant': 'Plant A', 'destination_center': 'DC 1', 'quantity': 50, 'status': 'pending', 'dispatch_date': '2024-06-02', 'created_at': '2024-05-02T12:00:00Z', 'updated_at': '2024-05-02T12:00:00Z'}}}`
  - Expected: `{'ordersTable': {'containsOrderId': 124}, 'kpiCards': {'updated': True}}`
- `shows_empty_state_when_no_orders_exist`: If /api/orders returns an empty orders array, the orders table displays an empty state message.
  - Input: `{'apiResponses': {'/api/orders': {'orders': [], 'total': 0, 'page': 1, 'page_size': 25}}}`
  - Expected: `{'ordersTable': {'emptyState': True, 'message': 'No orders found'}}`
- `filters_orders_and_kpis_by_selected_plant_and_status`: Selecting a plant and status in the filter bar triggers API calls with correct query params and updates orders table and KPI cards accordingly.
  - Input: `{'filterBar': {'plant': 'Plant A', 'status': 'delivered'}, 'apiResponses': {'/api/orders?plant=Plant%20A&status=delivered': {'orders': [{'id': 200, 'plant': 'Plant A', 'destination_center': 'DC 1', 'quantity': 10, 'status': 'delivered', 'dispatch_date': '2024-06-01', 'delivery_date': '2024-06-02', 'created_at': '2024-05-01T12:00:00Z', 'updated_at': '2024-05-02T12:00:00Z'}], 'total': 1, 'page': 1, 'page_size': 25}, '/api/kpis?plant=Plant%20A&status=delivered': {'dispatched_units': 10, 'completed_orders': 1, 'avg_lead_time_days': 1, 'fulfillment_rate': 100, 'dispatched_units_delta': 0, 'completed_orders_delta': 0, 'avg_lead_time_delta': 0, 'fulfillment_rate_delta': 0}}}`
  - Expected: `{'ordersTable': {'rows': 1, 'orderId': 200}, 'kpiCards': {'dispatched_units': 10, 'completed_orders': 1}}`
- `handles_api_4xx_error_with_validation_message`: If an API returns a 400 error with ApiError, the error banner displays the detail message and the affected component disables further actions.
  - Input: `{'apiResponses': {'/api/orders': {'status': 400, 'body': {'detail': 'Invalid filter'}}}}`
  - Expected: `{'component': 'ErrorBanner', 'text': 'Invalid filter', 'affectedComponentDisabled': 'OrdersTable'}`
- `shows_loading_indicators_while_fetching_data`: While API data is loading, skeletons or spinners are shown for KPI cards, charts, and orders table.
  - Input: `{'apiResponses': {'/api/kpis': {'delay': 1000}, '/api/orders': {'delay': 1000}}}`
  - Expected: `{'components': ['KpiCardsSkeleton', 'OrdersTableSkeleton']}`

### 🟢 PROD — Frontend SPA — Dashboard Page, Responsive Layout, Integration
> Implement the main dashboard page (SPA), assembling all UI components into the final layout per Figma. Ensure full responsiveness, error handling, and API integration. Wire up all hooks, state, and flows.
**Archivos:**
  - `frontend/src/pages/Dashboard.tsx`  
  - `frontend/src/tests/KpiCard.test.tsx`  
  - `frontend/src/tests/OrdersTable.test.tsx`


---

# §3 Reglas de Infraestructura (obligatorias)

## §3.1 Dockerfiles
- `WORKDIR /app` en todos los Dockerfiles — paths portables, nunca UUIDs ni `/workspace/...`
- El `docker build` debe funcionar en cualquier máquina sin modificaciones

## §3.2 Base de Datos — Auto-Init Obligatorio
Si el proyecto usa base de datos relacional (PostgreSQL, MySQL, SQLite, MariaDB, etc.),
el backend DEBE ejecutar esta secuencia automáticamente al arrancar el contenedor:

1. **Esperar a que la DB esté lista** — retry loop o wait-for-it, nunca asumir que está disponible
2. **Correr migraciones** — `alembic upgrade head` / `prisma migrate deploy` / `knex migrate:latest` / etc.
3. **Seed de datos de ejemplo** — solo si la tabla principal está vacía (idempotente, nunca duplica al reiniciar)
   - Insertar **3–5 registros realistas** por entidad principal
   - El seed usa los mismos modelos/schemas del proyecto — nunca SQL crudo hardcodeado
   - Patrón Python: `if db.query(Model).count() == 0: db.add_all([...]); db.commit()`
   - Patrón Node: `const count = await prisma.model.count(); if (count === 0) { await prisma.model.createMany({...}) }`

Resultado: después de `./run.sh` la app tiene datos de ejemplo listos, sin pasos manuales.

## §3.3 Puertos de Servicio
- Rango obligatorio para **todos** los puertos del host en docker-compose.yml: **21000–65000**.
- Aplica a TODOS los servicios: backends, frontends Y bases de datos / infraestructura.
- El puerto interno del contenedor se mantiene en el default de la tecnología:
  | Tecnología | Puerto interno | Ejemplo host mapping |
  |-----------|---------------|----------------------|
  | PostgreSQL | 5432 | `'25432:5432'` |
  | MySQL      | 3306 | `'23306:3306'` |
  | Redis      | 6379 | `'26379:6379'` |
  | MongoDB    | 27017 | `'37017:27017'` |
  | Backend API | (PORT TABLE §1.1) | `'23001:23001'` |
- NUNCA exponer 3000, 5000, 5432, 6379, 8000, 8080, 8443 en el lado del host.
- El Tech Lead remapeará automáticamente cualquier puerto fuera del rango 21000–65000.

## §3.4 Frontend con Vite / React / Vue
- `index.html` en la RAÍZ del proyecto (mismo nivel que `package.json` y `vite.config.js`)
- NUNCA solo en `public/` — Vite requiere el entry point en la raíz
- Entry point: `<script type='module' src='/src/main.jsx'></script>`

## §3.5 Variables de Entorno
- Vite: `import.meta.env.VITE_NOMBRE` con fallback → `|| 'http://localhost:PUERTO'` (PUERTO del PORT TABLE §1.1)
- Nunca hardcodear URLs, tokens ni secrets en código fuente

## §3.6 Criterios de Finalización
- Todos los archivos listados en §2 deben existir en disco
- Código completo y funcional — sin TODOs ni stubs
- Tests corriendo y pasando antes del commit final
- `git add -A && git commit -m 'feat: implement project'`

## §3.7 Configuración de Test Tooling (requerida por ítems 🔴 TEST del §2)

### jest
- Test files → `{project_root}/tests/*.test.{js,jsx,ts,tsx}` (never `.spec.*` co-located with source)
- `package.json` MUST include in `devDependencies`: `jest`, `@types/jest`
- `package.json` MUST include script: `"test": "jest --coverage"`
- Run: `npx jest --coverage`

### pytest
- Test files → `{service_root}/tests/test_*.py` (never co-located with source)
- `requirements.txt` MUST include: `pytest`, `pytest-cov`, `pytest-asyncio`, `httpx`
- Run: `python -m pytest tests/ --tb=short -q --cov=. --cov-report=term-missing`