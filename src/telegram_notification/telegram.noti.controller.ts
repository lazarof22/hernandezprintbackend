import { Controller, Post, Body } from '@nestjs/common';
import { TelegramNotiService } from './telegram.noti.service';

@Controller('telegram')
export class TelegramNotiController {
    constructor(private readonly telegramService: TelegramNotiService) { }

    @Post('send')
    async sendMessage(@Body('message') message: string) {
        await this.telegramService.sendMessage(message);
        return { success: true };
    }
}
