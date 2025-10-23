import { ApiProperty } from '@nestjs/swagger';
import { PartialType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';
import { IsBoolean, IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, Min, Max, ValidateNested, IsArray, IsNumber } from 'class-validator';
import { Availability } from 'generated/prisma';

export class CreateProductDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty()
  @IsNumber()
  price: number;

  @ApiProperty({ required: false, default: false })
  @IsOptional()
  @IsBoolean()
  sale: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @ValidateNested()
  @Type(() => DescriptionDto)
  description?: DescriptionDto | null;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsEnum(Availability)
  availability: Availability;

  @ApiProperty({ required: false })
  @IsArray()
  @IsOptional()
  @ValidateNested({each: true})
  @Type(() => ReviewDto)
  reviews?: ReviewDto[];

  @ApiProperty({ required: false })
  @IsOptional()
  @IsArray()
  @IsString({each: true})
  tags?: string[];
}

export class UpdateProductDto extends PartialType(CreateProductDto) {}

export class ReviewDto {

  @ApiProperty()
  @IsString()
  title: string;

  @ApiProperty()
  @IsString()
  content: string;

  @ApiProperty()
  @IsInt()
  @Min(1)
  @Max(5)
  rating: number;
}

export class TagDto {

  @ApiProperty()
  @IsString()
  content: string;
}

export class DescriptionDto {

  @ApiProperty()
  @IsString()
  content: string;
}

