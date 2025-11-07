import { Controller, Get, Post, Body } from '@nestjs/common';
import { SalesService } from './sales.service';

@Controller()
export class SalesController {
  constructor(private readonly salesService: SalesService) {}

  // ✅ Registrar una compra
  @Post('addSale')
  addSale(@Body() saleData: any) {
    return this.salesService.addSale(saleData);
  }

  // ✅ Listar todas las compras
  @Get('sales')
  getSales() {
    return this.salesService.getAllSales();
  }
}
