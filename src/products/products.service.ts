import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class ProductsService {
  private products: any[];

  constructor() {
    // ✅ Usa __dirname para resolver bien la ruta al JSON incluso en producción (Render)
    const filePath = path.join(process.cwd(), 'src', 'products', 'products.json');
    const data = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(data);

    // Asegura que los datos sean válidos
    this.products = parsed.products || parsed;
  }

  // 🔍 Buscar por texto
  search(query?: string) {
    if (!query) return this.products;
    const lowerQuery = query.toLowerCase();
    return this.products.filter((p) =>
      p.title.toLowerCase().includes(lowerQuery)
    );
  }

  // 🔎 Buscar por ID
  findById(id: number) {
    return this.products.find((p) => p.id === id);
  }
}
