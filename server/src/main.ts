import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import type { NextFunction, Request, Response } from 'express';
import { existsSync } from 'fs';
import { join } from 'path';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './common/filters/http-exception.filter';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';

const PORT = Number(process.env.PORT) || 3000;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';
const CLIENT_DIST = join(process.cwd(), '..', 'client', 'dist');

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Every API route lives under /api so it never clashes with React routes like /cart
  app.setGlobalPrefix('api');

  // Allow the Vite dev server to call the API
  app.enableCors({ origin: CLIENT_URL, credentials: true });

  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.useGlobalInterceptors(new TransformInterceptor());
  app.useGlobalFilters(new AllExceptionsFilter());

  // In production, serve the built React app and send unknown routes to index.html
  if (existsSync(CLIENT_DIST)) {
    app.useStaticAssets(CLIENT_DIST);
    app.use((req: Request, res: Response, next: NextFunction) => {
      if (req.method === 'GET' && !req.path.startsWith('/api')) {
        return res.sendFile(join(CLIENT_DIST, 'index.html'));
      }
      next();
    });
  }

  await app.listen(PORT);
  console.log(`NYX Store API running at http://localhost:${PORT}/api`);
}

void bootstrap();
