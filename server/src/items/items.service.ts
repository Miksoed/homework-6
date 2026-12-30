import { Injectable } from '@nestjs/common';

export interface Item {
  id: number;
  title: string;
}

@Injectable()
export class ItemsService {
  private readonly items: Item[] = [];

  findAll(): Item[] {
    return this.items;
  }

  create(title: string): Item {
    const item = { id: this.items.length + 1, title };
    this.items.push(item);
    return item;
  }
}
