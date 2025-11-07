import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import cors from 'cors';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(cors({ origin: '*' })); // cambia '*' por tu dominio Netlify en prod
  app.setGlobalPrefix('api');
  await app.listen(process.env.PORT || 5050);
  console.log(`🚀 Servidor corriendo en puerto ${process.env.PORT || 5050}`);
}
bootstrap();
