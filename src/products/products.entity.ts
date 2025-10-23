import { Availability, Product } from "generated/prisma"
import { ApiProperty } from '@nestjs/swagger';

export class ProductEntity implements Product {
  @ApiProperty()
  id: number;

  @ApiProperty()
  name: string;

  @ApiProperty()
  price: number;

  @ApiProperty()
  sale: boolean;

  @ApiProperty({ required: false, nullable: true })
  description: string | null;

  @ApiProperty()
  availability: Availability;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
