# DistroViz

Dashboard web full-stack para visualizar la distribución de producto terminado en manufactura.

## Stack Tecnológico

- **Backend**: Node.js v20.x, Express v4.18.x, TypeScript v5.x, WebSocket (ws v8.x)
- **Frontend**: React v18.x, Vite v4.x, TypeScript v5.x, Recharts v2.x, Lucide React v0.263.x
- **Base de datos**: PostgreSQL v15.x
- **Cache**: Redis v7.x
- **Infraestructura**: Docker 24.x, Docker Compose v2.x

## Servicios y Puertos

| Servicio  | Puerto |
|-----------|--------|
| API       | 23001  |
| Postgres  | 25432  |
| Redis     | 26379  |

## Inicio Rápido

```bash
./run.sh
```

Esto iniciara todos los servicios con Docker Compose:
- API service en http://localhost:23001
- PostgreSQL en localhost:25432
- Redis en localhost:26379

## Variables de Entorno

| Variable             | Descripcion                | Valor por defecto |
|---------------------|---------------------------|-------------------|
| PORT                | Puerto del API           | 23001             |
| POSTGRES_HOST       | Host de PostgreSQL       | postgres          |
| POSTGRES_PORT       | Puerto de PostgreSQL      | 5432              |
| POSTGRES_USER       | Usuario de PostgreSQL    | distroviz         |
| POSTGRES_PASSWORD   | Password de PostgreSQL   | distrovizpass     |
| POSTGRES_DB         | Base de datos            | distroviz         |
| REDIS_HOST          | Host de Redis            | redis             |
| REDIS_PORT          | Puerto de Redis          | 6379              |

## API Endpoints

- `GET /api/orders` - Lista de ordenes (paginacion, filtros)
- `POST /api/orders` - Crear orden
- `GET /api/orders/:id` - Obtener orden por ID
- `PUT /api/orders/:id` - Actualizar orden
- `DELETE /api/orders/:id` - Eliminar orden
- `GET /api/plants` - Lista de plantas
- `GET /api/distribution-centers` - Lista de centros de distribucion
- `GET /api/kpis` - Metricas KPIs
- `GET /api/trends` - Datos de tendencia
- `GET /api/plant-volumes` - Volumen por planta
- `WS /ws/orders` - WebSocket para eventos en tiempo real

## Diseño

Tokens de diseño extraidos de UIUX_DESIGN_CONTRACT.md:
- Paleta de colores basada en azul corporativo (#2563EB)
- Tipografia: Inter, sans-serif
- Esquema de color: modo claro/oscuro
- Iconos: Lucide, 20px default, stroke width 2