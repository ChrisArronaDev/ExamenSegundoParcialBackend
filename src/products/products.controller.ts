import { Controller, Get, Param, Query } from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('items')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  // GET /api/items?q=beauty
  @Get()
  getItems(@Query('q') query?: string) {
    return this.productsService.search(query);
  }

  // GET /api/items/:id
  @Get(':id')
  getItemById(@Param('id') id: string) {
    return this.productsService.findById(Number(id));
  }
}
