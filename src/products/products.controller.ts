import { Controller, Get, Post, Body, Patch, Param, Delete, ValidationPipe, ParseIntPipe, NotFoundException } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateProductDto, UpdateProductDto } from './products.types';
import { ProductEntity } from './products.entity';

@Controller('products')
@ApiTags("products")
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new product' })
  @ApiCreatedResponse({type: ProductEntity})
  async create(@Body(ValidationPipe) createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  @Get()
  @ApiOperation({ summary: 'return all products' })
  @ApiOkResponse({type: ProductEntity, isArray: true})
  async findAll() {
    return this.productsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'return a product' })
  @ApiOkResponse({type: ProductEntity})
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const product = await this.productsService.findOne(id);
    if (!product) {
      throw new NotFoundException(`Product with ${id} does not exist.`);
    }
    return product;
  }

  @Patch(':id')
  @ApiOperation({ summary: 'update a product' })
  @ApiOkResponse({type: ProductEntity})
  @ApiOperation({ summary: 'Update an products' })
  async update(@Param('id', ParseIntPipe) id: number, @Body() updateProductDto: UpdateProductDto) {
    const product = await this.productsService.findOne(id);
    if (!product) {
      throw new NotFoundException(`Product with ${id} does not exist.`);
    }
    return this.productsService.update(id, updateProductDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'delete a product' })
  @ApiOkResponse({type: ProductEntity})
  async remove(@Param('id', ParseIntPipe) id: number) {
    const product = await this.productsService.findOne(id);
    if (!product) {
      throw new NotFoundException(`Product with ${id} does not exist.`);
    }
    return this.productsService.remove(id);
  }
}
