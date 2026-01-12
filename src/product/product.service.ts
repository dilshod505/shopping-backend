import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductService {
  private products = [
    {
      id: 1,
      name: 'Max',
      price: 1889,
      color: 'black',
      size: '42',
      discount: 990,
      count: 5,
      image: 'https://photo_1',
    },
    {
      id: 2,
      name: 'Max',
      price: 1889,
      color: 'black',
      size: '42',
      discount: 990,
      count: 5,
      image: 'https://photo_1',
    },
  ];

  private id = 2;

  create(createProductDto: CreateProductDto) {
    const newProduct = { id: this.id++, ...createProductDto };
    this.products.push(newProduct);
    return newProduct;
  }

  findAll() {
    return this.products; // array faqat data sifatida
  }

  findOne(id: number) {
    return this.products.find((p) => p.id === id);
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) return null;

    this.products[index] = { ...this.products[index], ...updateProductDto };
    return this.products[index];
  }

  remove(id: number) {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) return null;

    return this.products.splice(index, 1)[0];
  }
}
