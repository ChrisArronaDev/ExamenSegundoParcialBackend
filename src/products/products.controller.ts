import { Controller, Get, Param, Query } from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('items')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  getItems(@Query('q') q?: string) {
    const results = this.productsService.findAll(q);
    return { total: results.length, results };
  }

  @Get(':id')
  getItem(@Param('id') id: number) {
    const item = this.productsService.findOne(id);
    if (!item) return { error: 'Item not found' };
    return item;
  }
}
