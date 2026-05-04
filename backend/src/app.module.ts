import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { BooksModule } from './books/books.module';
import { BorrowingModule } from './borrowing/borrowing.module';
import { FeedbackModule } from './feedback/feedback.module';
import { ConfigModule } from "@nestjs/config";




@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'SZ25@dushnik',
      database: 'book_social_network',
      autoLoadEntities: true,
      synchronize: true,
     
      

    }),
    AuthModule,
    UsersModule,
    BooksModule,
    BorrowingModule,
    FeedbackModule,
   
  ],
})
export class AppModule { }
