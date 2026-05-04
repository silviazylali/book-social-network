import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Borrow } from "./entity/borrow.entity";
import { BorrowingService } from "./borrowing.service";
import { BorrowingController } from "./borrowing.controller";
import { Book } from "../books/entity/book.entity";
import { User } from "../users/entity/user.entity";

@Module({
  imports: [TypeOrmModule.forFeature([Borrow, Book, User])],
  providers: [BorrowingService],
  controllers: [BorrowingController],
  exports: [BorrowingService],
})
export class BorrowingModule { }
