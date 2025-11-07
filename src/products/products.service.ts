import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class ProductsService {
  private products;

  constructor() {
    // 🔥 Siempre busca el archivo dentro de "src/products"
    const filePath = path.join(process.cwd(), 'src', 'products', 'products.json');
    if (!fs.existsSync(filePath)) {
      throw new Error(`❌ No se encontró el archivo products.json en: ${filePath}`);
    }
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    this.products = data.products || data;
  }

  findAll(q?: string) {
    if (!q) return this.products;
    const query = q.toLowerCase();
    return this.products.filter(p =>
      p.title.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query)
    );
  }

  findOne(id: number) {
    return this.products.find(p => Number(p.id) === Number(id));
  }
}
