import { Inject, Injectable } from '@nestjs/common';
import { DRIZZLE } from './db/db.module';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as schema from './db/schema'
import { CreateItemDto } from './dto/create-item.schema';

@Injectable()
export class AppService {
  constructor(
    @Inject(DRIZZLE) private readonly db: NodePgDatabase<typeof schema>,
  ) {}

  getHello(name: string): string {
    const userName: string = name || 'Юзернейм';
    return `Хеллоу, ${userName}! Логика внутри сервиса отработала.`;
  }

  async createItem(dto: CreateItemDto) {
    const [newItem] = await this.db
      .insert(schema.items)
      .values({
        title: dto.title,
        price: dto.price
      })
      .returning();
  }

  async getAllItems() {
    return await this.db
      .select()
      .from(schema.items);
  }
}
