import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class TelegramNotiService {
    private readonly botToken = '8296878997:AAH2Cah7iPTTHNe2MT-5vXPng1loKmSCmAg'; // Reemplaza con tu token real
    private readonly chatId = '6078099048'; // Reemplaza con tu chat id

    async sendMessage(message: string): Promise<any> {
        const url = `https://api.telegram.org/bot${this.botToken}/sendMessage`;
        return axios.post(url, {
            chat_id: this.chatId,
            text: message,
        });
    }
}
