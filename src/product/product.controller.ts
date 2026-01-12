import { Controller, Get, Post, Body } from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('products')
@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Post()
  create(@Body() createProductDto: CreateProductDto) {
    const product = this.productService.create(createProductDto);
    return {
      success: true,
      message: 'Product successfully added',
      data: product,
    };
  }

  @Get()
  findAll() {
    const products = this.productService.findAll();
    return {
      success: true,
      message: 'All products fetched successfully',
      data: products,
    };
  }
}
