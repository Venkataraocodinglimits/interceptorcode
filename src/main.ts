import { HttpExceptionFilter } from './common/filters/http-exception/http-exception.filter';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalFilters(new HttpExceptionFilter())
  const config=new DocumentBuilder()
  .setTitle('project')
  .setDescription('develop a medium level prject using nest.js fundsmentals')
  .setVersion('1.0')
  .addBearerAuth() /// add JWT support
  .addTag("phone")
  .build()
  const document=SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("run", app, document);
  await app.listen(process.env.PORT ?? 3006);
}
bootstrap();
