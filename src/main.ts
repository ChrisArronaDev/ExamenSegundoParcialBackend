import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ✅ Habilitar CORS correctamente (sin importar "cors")
  app.enableCors({
    origin: '*', // cámbialo por tu dominio Netlify cuando subas el frontend
  });

  app.setGlobalPrefix('api');
  const port = process.env.PORT || 5050;
  await app.listen(port);
  console.log(`🚀 Servidor corriendo en http://localhost:${port}/api`);
}

bootstrap();
