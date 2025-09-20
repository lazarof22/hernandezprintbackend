import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductoModule } from './producto/producto.module';
import { ServicioModule } from './servicio/servicio.module';
import { PeliculaModule } from './pelicula/pelicula.module';
import { SerieModule } from './serie/serie.module';
import { TelegramNotificationModule } from './telegram_notification/telegram-notification.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot(),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('MONGODB_URI'),
      }),
      inject: [ConfigService],
    }),
    ProductoModule,
    ServicioModule,
    PeliculaModule,
    SerieModule,
    TelegramNotificationModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
