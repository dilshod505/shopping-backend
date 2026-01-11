import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNumber,
  IsNotEmpty,
} from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'Nike Air Max' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 1889 })
  @IsNumber()
  price: number;

  @ApiProperty({ example: 'black' })
  @IsString()
  color: string;

  @ApiProperty({ example: '42' })
  @IsString()
  size: string;

  @ApiProperty({ example: 990 })
  @IsNumber()
  discount: number;

  @ApiProperty({ example: 5 })
  @IsNumber()
  count: number;

  @ApiProperty({ example: 'https://photo_1' })
  @IsString()
  image: string;
}
