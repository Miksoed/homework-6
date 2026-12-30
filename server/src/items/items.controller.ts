import { BadRequestException, Body, Controller, Get, Post } from '@nestjs/common';
import { ItemsService } from './items.service';

@Controller('items')
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}

  @Get()
  findAll() {
    return this.itemsService.findAll();
  }

  @Post()
  create(@Body() body?: { title?: unknown }) {
    const title = body?.title;
    if (typeof title !== 'string' || !title.trim()) {
      throw new BadRequestException('Название не должно быть пустым');
    }
    return this.itemsService.create(title.trim());
  }
}
