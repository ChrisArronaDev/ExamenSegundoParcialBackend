import { Controller, Post, Body, Get } from '@nestjs/common';
import { SalesService, Sale } from './sales.service';
import { ProductsService } from '../products/products.service';

@Controller()
export class SalesController {
  constructor(
    private readonly salesService: SalesService,
    private readonly productsService: ProductsService,
  ) {}

  @Post('addSale')
  async addSale(@Body() body: { itemId: number; quantity: number; buyerName: string }) {
    const product = this.productsService.findOne(body.itemId);
    if (!product) return { success: false, error: 'Producto no encontrado' };
    const sale = await this.salesService.addSale(product, body.quantity, body.buyerName);
    return { success: true, sale };
  }

  @Get('sales')
  async getSales(): Promise<{ sales: any[] }> {
    const sales = await this.salesService.listSales();
    return { sales };
  }
}
