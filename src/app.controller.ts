import { Controller, DefaultValuePipe, Get, Post, Body, Param, ParseBoolPipe, ParseIntPipe, Query } from '@nestjs/common';
import { AppService } from './app.service';
import { ZodValidationPipe } from './pipes/zod-validation.pipe';
import { CreateItemDto, CreateItemSchema } from './dto/create-item.schema';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('hello')
  getHello(@Query('name') name?: string): string {
    return this.appService.getHello(name);
  }

  @Get('users/:id')
  getUserById(@Param('id', ParseIntPipe) id: number) {
    return {
      userId: id,
      typeOfId: typeof id
    };
  }

  @Get('items')
  getItems(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('active', new DefaultValuePipe(false), ParseBoolPipe) active: boolean
  ) {
    return {
      page,
      active,
      info: `Загружаем страницу №${page}, только активные: ${active}`
    };
  }

  @Post('items')
  createItem(
    @Body(new ZodValidationPipe(CreateItemSchema)) body: CreateItemDto
  ) {
    return {
      status: 'created',
      item: body
    };
  }
}
