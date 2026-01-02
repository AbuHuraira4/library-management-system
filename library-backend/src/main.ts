import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable validation for DTOs
  app.useGlobalPipes(new ValidationPipe());

  // Enable CORS (frontend will run on different port)
  app.enableCors();

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
