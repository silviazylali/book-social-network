import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FeedbackService } from './feedback.service';
import { FeedbackController } from './feedback.controller';
import { Feedback } from './entity/feedback.entity';
import { Book } from '../books/entity/book.entity';
import { User } from '../users/entity/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Feedback, Book, User])],
  controllers: [FeedbackController],
  providers: [FeedbackService],
})
export class FeedbackModule { }