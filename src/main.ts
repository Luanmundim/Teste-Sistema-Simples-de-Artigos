import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function server() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  app.enableCors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  });

  app.setGlobalPrefix('api');

  const port = process.env.PORT || 3000;
  await app.listen(port);
  
  console.log(`Application is running on: http://localhost:${port}/api`);
  console.log(`API Endpoints:`);
  console.log(`POST   /api/auth/login`);
  console.log(`GET    /api/permissions`);
  console.log(`POST   /api/users`);
  console.log(`GET    /api/users`);
  console.log(`GET    /api/users/:id`);
  console.log(`PATCH  /api/users/:id`);
  console.log(`DELETE /api/users/:id`);
  console.log(`POST   /api/articles`);
  console.log(`GET    /api/articles`);
  console.log(`GET    /api/articles/:id`);
  console.log(`PATCH  /api/articles/:id`);
  console.log(`DELETE /api/articles/:id`);
}

server();