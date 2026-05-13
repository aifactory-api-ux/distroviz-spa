interface EnvConfig {
  PORT: number;
  POSTGRES_HOST: string;
  POSTGRES_PORT: number;
  POSTGRES_USER: string;
  POSTGRES_PASSWORD: string;
  POSTGRES_DB: string;
  REDIS_HOST: string;
  REDIS_PORT: number;
  SECRET_KEY: string;
}

function parseIntOrThrow(value: string | undefined, fieldName: string): number {
  if (value === undefined || value === '') {
    throw new Error(`Missing required environment variable: ${fieldName}`);
  }
  const parsed = parseInt(value, 10);
  if (isNaN(parsed)) {
    throw new Error(`Invalid value for ${fieldName}: must be a number`);
  }
  return parsed;
}

export function validateEnv(): EnvConfig {
  const errors: string[] = [];

  const PORT = parseIntOrThrow(process.env.PORT, 'PORT');
  const POSTGRES_HOST = process.env.POSTGRES_HOST;
  const POSTGRES_PORT = parseIntOrThrow(process.env.POSTGRES_PORT, 'POSTGRES_PORT');
  const POSTGRES_USER = process.env.POSTGRES_USER;
  const POSTGRES_PASSWORD = process.env.POSTGRES_PASSWORD;
  const POSTGRES_DB = process.env.POSTGRES_DB;
  const REDIS_HOST = process.env.REDIS_HOST;
  const REDIS_PORT = parseIntOrThrow(process.env.REDIS_PORT, 'REDIS_PORT');
  const SECRET_KEY = process.env.SECRET_KEY;

  if (!POSTGRES_HOST) errors.push('Missing required: POSTGRES_HOST');
  if (!POSTGRES_USER) errors.push('Missing required: POSTGRES_USER');
  if (!POSTGRES_PASSWORD) errors.push('Missing required: POSTGRES_PASSWORD');
  if (!POSTGRES_DB) errors.push('Missing required: POSTGRES_DB');
  if (!REDIS_HOST) errors.push('Missing required: REDIS_HOST');
  if (!SECRET_KEY) errors.push('Missing required: SECRET_KEY');

  if (errors.length > 0) {
    throw new Error(`Environment validation failed: ${errors.join('; ')}`);
  }

  return {
    PORT,
    POSTGRES_HOST: POSTGRES_HOST!,
    POSTGRES_PORT,
    POSTGRES_USER: POSTGRES_USER!,
    POSTGRES_PASSWORD: POSTGRES_PASSWORD!,
    POSTGRES_DB: POSTGRES_DB!,
    REDIS_HOST: REDIS_HOST!,
    REDIS_PORT,
    SECRET_KEY: SECRET_KEY!,
  };
}

export const env = validateEnv();
