import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { ordersRouter } from './routes/orders';
import { plantsRouter } from './routes/plants';
import { distributionCentersRouter } from './routes/distributionCenters';
import { kpisRouter } from './routes/kpis';
import { trendsRouter } from './routes/trends';
import { plantVolumesRouter } from './routes/plantVolumes';
import { errorHandler } from './middleware/errorMiddleware';
import { loggerMiddleware } from './middleware/logger';

export const app: Express = express();

app.use(cors());
app.use(express.json());
app.use(loggerMiddleware);

app.get('/healthcheck', (_req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

app.use('/api/orders', ordersRouter);
app.use('/api/plants', plantsRouter);
app.use('/api/distribution-centers', distributionCentersRouter);
app.use('/api/kpis', kpisRouter);
app.use('/api/trends', trendsRouter);
app.use('/api/plant-volumes', plantVolumesRouter);

app.use(errorHandler);

app.use((_req: Request, _res: Response, next: NextFunction) => {
  next({ detail: 'Not found' });
});

app.use((err: { detail?: string }, _req: Request, res: Response, _next: NextFunction) => {
  res.status(404).json({ detail: err.detail || 'Not found' });
});
