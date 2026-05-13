import { Pool, QueryResult, QueryResultRow } from 'pg';

const pool = new Pool({
  host: process.env.POSTGRES_HOST || 'localhost',
  port: parseInt(process.env.POSTGRES_PORT || '5432', 10),
  user: process.env.POSTGRES_USER || 'distroviz',
  password: process.env.POSTGRES_PASSWORD || 'distrovizpass',
  database: process.env.POSTGRES_DB || 'distroviz',
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

pool.on('error', (err) => {
  console.error('Unexpected database error:', err);
});

export async function query<T extends QueryResultRow = QueryResultRow>(text: string, params?: unknown[]): Promise<T[]> {
  const result: QueryResult<T> = await pool.query(text, params);
  return result.rows;
}

export async function queryOne<T extends QueryResultRow = QueryResultRow>(text: string, params?: unknown[]): Promise<T | null> {
  const result: QueryResult<T> = await pool.query(text, params);
  return result.rows[0] ?? null;
}

export const db = {
  query: async (text: string, params?: unknown[]) => {
    const result = await pool.query(text, params);
    return result;
  },
};

const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS plants (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS distribution_centers (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  plant VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  plant VARCHAR(100) NOT NULL,
  destination_center VARCHAR(100) NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
  dispatch_date DATE NOT NULL,
  delivery_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
`;

const SEED_SQL = `
INSERT INTO plants (name) VALUES
  ('Norte'), ('Centro'), ('Sur'), ('Pacifico')
ON CONFLICT (name) DO NOTHING;

INSERT INTO distribution_centers (name, plant) VALUES
  ('CD Monterrey', 'Norte'),
  ('CD Saltillo',  'Norte'),
  ('CD Bajio',     'Centro'),
  ('CD Merida',    'Sur'),
  ('CD Tijuana',   'Pacifico')
ON CONFLICT DO NOTHING;

INSERT INTO orders (plant, destination_center, quantity, status, dispatch_date, delivery_date, created_at)
SELECT plant, destination_center, quantity, status, dispatch_date::date, delivery_date::date, created_at::timestamptz
FROM (VALUES
  ('Norte',    'CD Monterrey', 1240, 'delivered',  '2026-05-12', '2026-05-13', '2026-05-12 08:00:00+00'),
  ('Centro',   'CD Bajio',     860,  'in_transit', '2026-05-12', NULL,           '2026-05-12 09:00:00+00'),
  ('Sur',      'CD Merida',    520,  'pending',    '2026-05-13', '2026-05-15', '2026-05-13 07:00:00+00'),
  ('Pacifico', 'CD Tijuana',   310,  'cancelled',  '2026-05-11', NULL,           '2026-05-11 10:00:00+00'),
  ('Norte',    'CD Saltillo',  1080, 'delivered',  '2026-05-10', '2026-05-12', '2026-05-10 08:30:00+00'),
  ('Centro',   'CD Bajio',     740,  'delivered',  '2026-05-09', '2026-05-11', '2026-05-09 09:00:00+00'),
  ('Sur',      'CD Merida',    600,  'delivered',  '2026-05-08', '2026-05-10', '2026-05-08 07:30:00+00'),
  ('Pacifico', 'CD Tijuana',   420,  'in_transit', '2026-05-07', NULL,           '2026-05-07 11:00:00+00'),
  ('Norte',    'CD Monterrey', 980,  'delivered',  '2026-05-06', '2026-05-08', '2026-05-06 08:00:00+00'),
  ('Centro',   'CD Bajio',     560,  'pending',    '2026-05-05', NULL,           '2026-05-05 09:30:00+00'),
  ('Sur',      'CD Merida',    380,  'delivered',  '2026-05-04', '2026-05-06', '2026-05-04 07:00:00+00'),
  ('Pacifico', 'CD Tijuana',   290,  'cancelled',  '2026-05-03', NULL,           '2026-05-03 10:00:00+00'),
  ('Norte',    'CD Saltillo',  1100, 'delivered',  '2026-05-02', '2026-05-04', '2026-05-02 08:00:00+00'),
  ('Centro',   'CD Bajio',     820,  'delivered',  '2026-05-01', '2026-05-03', '2026-05-01 09:00:00+00'),
  ('Sur',      'CD Merida',    490,  'in_transit', '2026-04-30', NULL,           '2026-04-30 07:30:00+00')
) AS v(plant, destination_center, quantity, status, dispatch_date, delivery_date, created_at)
WHERE NOT EXISTS (SELECT 1 FROM orders LIMIT 1);
`;

export async function connectDatabase(): Promise<void> {
  await pool.query('SELECT NOW()');
  await pool.query(SCHEMA_SQL);
  await pool.query(SEED_SQL);
  console.log('Database schema ready');
}

export { pool };
