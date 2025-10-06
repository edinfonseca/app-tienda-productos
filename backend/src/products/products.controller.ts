import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  Query,
} from "@nestjs/common";
import { ProductsService } from "./products.service";

@Controller("api/products")
export class ProductsController {
  constructor(private service: ProductsService) {}

  @Get()
  getAll(
    @Query("title") title?: string,
    @Query("categoryId") categoryId?: string
  ) {
    const params: { title?: string; categoryId?: number | null } = {};
    if (title) params.title = title;
    if (categoryId !== undefined && categoryId !== null && categoryId !== "")
      params.categoryId = Number(categoryId);
    return this.service.findAll(params);
  }

  @Get(":id")
  getOne(@Param("id", ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  create(
    @Body()
    body: {
      title: string;
      price: number;
      description: string;
      categoryId: number;
      image: string;
      rate: number;
      count: number;
    }
  ) {
    return this.service.create(body);
  }

  @Put(":id")
  update(
    @Param("id", ParseIntPipe) id: number,
    @Body()
    body: Partial<{
      title: string;
      price: number;
      description: string;
      categoryId: number;
      image: string;
      rate: number;
      count: number;
    }>
  ) {
    return this.service.update(id, body);
  }

  @Delete(":id")
  remove(@Param("id", ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
