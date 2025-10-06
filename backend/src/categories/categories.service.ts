import { Injectable, NotFoundException } from '@nestjs/common';
import { pool } from '../db';

export type Category = { id: number; title: string };

@Injectable()
export class CategoriesService {
  async findAll(): Promise<Category[]> {
    const response = await pool.query('SELECT id, title FROM category ORDER BY id');
    return response.rows;
  }

  async findOne(id: number): Promise<Category> {
    const response = await pool.query('SELECT id, title FROM category WHERE id = $1', [id]);
    if (response.rowCount === 0) throw new NotFoundException('categoria no encontrada');
    return response.rows[0];
  }

  async create(title: string): Promise<Category> {
    const response = await pool.query('INSERT INTO category (title) VALUES ($1) RETURNING id, title', [title]);
    return response.rows[0];
  }

  async update(id: number, title: string): Promise<Category> {
    const response= await pool.query('UPDATE category SET title = $1 WHERE id = $2 RETURNING id, title', [title, id]);
    if (response.rowCount === 0) throw new NotFoundException('categoria no encontrada');
    return response.rows[0];
  }

  async remove(id: number): Promise<{ deleted: boolean }> {
    const response = await pool.query('DELETE FROM category WHERE id = $1', [id]);
    if (response.rowCount === 0) throw new NotFoundException('Categoria no encontrada');
    return { deleted: true };
  }
}
