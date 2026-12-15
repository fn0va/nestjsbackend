import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(name: string): string {
    const userName: string = name || 'Юзернейм';
    return `Хеллоу, ${userName}! Логика внутри сервиса отработала.`;
  }
}
