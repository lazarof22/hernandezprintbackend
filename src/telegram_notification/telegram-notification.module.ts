import { Module } from '@nestjs/common';
import { TelegramNotiService } from './telegram.noti.service';
import { TelegramNotiController } from './telegram.noti.controller';

@Module({
    providers: [TelegramNotiService],
    controllers: [TelegramNotiController],
})
export class TelegramNotificationModule { }
