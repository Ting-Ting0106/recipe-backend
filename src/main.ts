import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,              //只接受 DTO 中有驗證 Decorator 的欄位
      forbidNonWhitelisted: true,   //如果 Client 多傳不允許的欄位，直接回傳錯誤
      transform: true,              //協助將 Request 資料轉成 DTO 所指定的型別或 class 實例
    })
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
