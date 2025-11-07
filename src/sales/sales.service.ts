import { Injectable } from '@nestjs/common';
import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';
import { nanoid } from 'nanoid';
import * as path from 'path';

export interface Sale {
  saleId: string;
  itemId: number;
  title: string;
  price: number;
  quantity: number;
  total: number;
  buyerName: string;
  createdAt: string;
}

interface DBSchema {
  sales: Sale[];
}

@Injectable()
export class SalesService {
  private db: Low<DBSchema>;

  constructor() {
    const file = path.join(__dirname, 'db.json');
    const adapter = new JSONFile<DBSchema>(file);
    this.db = new Low(adapter, { sales: [] });
    this.db.read();
  }

  async addSale(item, quantity = 1, buyerName = 'guest') {
    const sale: Sale = {
      saleId: nanoid(),
      itemId: item.id,
      title: item.title,
      price: item.price,
      quantity,
      total: Number((item.price * quantity).toFixed(2)),
      buyerName,
      createdAt: new Date().toISOString(),
    };
    this.db.data.sales.push(sale);
    await this.db.write();
    return sale;
  }

  async listSales() {
    await this.db.read();
    return this.db.data.sales;
  }
}
