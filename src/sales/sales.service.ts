import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class SalesService {
  private salesFilePath: string;

  constructor() {
    // 📁 Guardamos las ventas en un archivo local (sales.json)
    this.salesFilePath = path.join(process.cwd(), 'src', 'sales', 'sales.json');

    // Si no existe el archivo, lo creamos vacío
    if (!fs.existsSync(this.salesFilePath)) {
      fs.writeFileSync(this.salesFilePath, JSON.stringify([]));
    }
  }

  // ✅ Obtener todas las ventas
  getAllSales() {
    const data = fs.readFileSync(this.salesFilePath, 'utf8');
    try {
      return JSON.parse(data);
    } catch {
      return [];
    }
  }

  // ✅ Registrar nueva venta
  addSale(saleData: any) {
    try {
      const sales = this.getAllSales();

      const newSale = {
        id: sales.length + 1,
        productId: saleData.productId,
        title: saleData.title,
        price: saleData.price,
        quantity: saleData.quantity || 1,
        total: saleData.price * (saleData.quantity || 1),
        date: new Date().toISOString(),
      };

      sales.push(newSale);
      fs.writeFileSync(this.salesFilePath, JSON.stringify(sales, null, 2));

      return { success: true, sale: newSale };
    } catch (err) {
      console.error('❌ Error al registrar venta:', err);
      return { success: false, error: err.message };
    }
  }
}
