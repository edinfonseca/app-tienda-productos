import { Injectable, NotFoundException } from "@nestjs/common";
import { pool } from "../db";

export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category_id: number;
  image?: string | null;
  rate: number;
  count: number;
};

@Injectable()
export class ProductsService {
  async findAll(params?: {
    title?: string;
    categoryId?: number | null;
  }): Promise<Product[]> {
    const where: string[] = [];
    const values: any[] = [];
    let i = 1;

    if (params?.title) {
      where.push(`(p.title ILIKE $${i})`);
      values.push(`%${params.title}%`);
      i++;
    }
    if (params?.categoryId !== undefined && params?.categoryId !== null) {
      where.push(`p.category_id = $${i}`);
      values.push(params.categoryId);
      i++;
    }

    const sql = `
      SELECT p.id, p.title, p.price, p.description, p.category_id, c.title as category_title, p.image, p.rate, p.count
      FROM product p
      LEFT JOIN category c ON c.id = p.category_id
      ${where.length ? "WHERE " + where.join(" AND ") : ""}
      ORDER BY p.id ASC
    `;
    const response = await pool.query(sql, values);
    return response.rows;
  }

  async findOne(id: number): Promise<Product> {
    const response = await pool.query(
      `
      SELECT p.id, p.title, p.price, p.description, p.category_id, c.title as category_title, p.image, p.rate, p.count
      FROM product p
      LEFT JOIN category c ON c.id = p.category_id
      WHERE p.id = $1
      `,
      [id]
    );
    if (response.rowCount === 0)
      throw new NotFoundException("Producto no encontrado");
    return response.rows[0];
  }

  async create(data: {
    title: string;
    price: number;
    description: string;
    categoryId: number;
    image: string | null;
    rate: number;
    count: number;
  }): Promise<Product> {
    const response = await pool.query(
      "INSERT INTO product (title, price, description, category_id, image, rate, count) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id",
      [
        data.title,
        data.price,
        data.description,
        data.categoryId,
        data.image ?? null,
        data.rate,
        data.count,
      ]
    );
    return this.findOne(response.rows[0].id);
  }

  async update(
    id: number,
    data: Partial<{
      title: string;
      price: number;
      description: string;
      categoryId: number;
      image: string | null;
      rate: number;
      count: number;
    }>
  ): Promise<Product> {
    const sql = `UPDATE product SET title= $1, price= $2, description= $3, category_id= $4, image= $5, rate= $6, count= $7  WHERE id= $8 RETURNING id`;
    const response = await pool.query(sql, [
      data.title,
      data.price,
      data.description,
      data.categoryId,
      data.image ?? null,
      data.rate,
      data.count,
      id,
    ]);
    if (response.rowCount === 0) throw new NotFoundException("Producto no encontrado");
    return this.findOne(id);
  }

  async remove(id: number): Promise<{ deleted: boolean }> {
    const response = await pool.query("DELETE FROM product WHERE id = $1", [id]);
    if (response.rowCount === 0) throw new NotFoundException("Producto no encontrado");
    return { deleted: true };
  }
}
