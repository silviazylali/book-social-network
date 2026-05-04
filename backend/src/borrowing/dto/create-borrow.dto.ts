import { IsNotEmpty, IsNumber } from 'class-validator';

export class CreateBorrowDto {
    @IsNumber()
    @IsNotEmpty()
    bookId: number;
}
