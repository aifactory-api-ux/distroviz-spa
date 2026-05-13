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
