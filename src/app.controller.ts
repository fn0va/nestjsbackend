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
  getItems() {
    return this.appService.getAllItems();
  }

  @Post('items')
  createItem(
    @Body(new ZodValidationPipe(CreateItemSchema)) body: CreateItemDto
  ) {
    return this.appService.createItem(body);
  }
}
