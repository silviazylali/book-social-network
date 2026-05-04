import { Entity, PrimaryGeneratedColumn, ManyToOne, Column } from "typeorm";
import { User } from "../../users/entity/user.entity";
import { Book } from "../../books/entity/book.entity";

export enum BorrowStatus {
    BORROWED = "BORROWED",
    RETURNED = "RETURNED",
    WAITING = "WAITING",
}

@Entity()
export class Borrow {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User, (user) => user.borrows, { eager: true })
    borrower: User;

    @ManyToOne(() => Book, (book) => book.borrows, { eager: true })
    book: Book;

    @Column({
        type: "enum",
        enum: BorrowStatus,
        default: BorrowStatus.BORROWED,
    })
    status: BorrowStatus;
}
