import { Module } from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { ReviewsController } from './reviews.controller';
import { DatabaseModule } from 'src/database/database.module';

@Module({
  controllers: [ReviewsController],
  imports: [DatabaseModule],
  providers: [ReviewsService],
})
export class ReviewsModule {}
