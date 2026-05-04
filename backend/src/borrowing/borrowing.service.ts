import { Injectable, BadRequestException, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Borrow, BorrowStatus } from "./entity/borrow.entity";
import { Book } from "../books/entity/book.entity";
import { User } from "../users/entity/user.entity";

@Injectable()
export class BorrowingService {
    constructor(
        @InjectRepository(Borrow)
        private readonly borrowRepository: Repository<Borrow>,
        @InjectRepository(Book)
        private readonly bookRepository: Repository<Book>,
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) { }

    async borrowBook(bookId: number, userId: number): Promise<Borrow> {
        const book = await this.bookRepository.findOne({ where: { id: bookId } });
        const user = await this.userRepository.findOne({ where: { id: userId } });

        if (!book || !user) throw new NotFoundException("Book or User not found");

        if (!book.isAvailable) {
            const waiting = this.borrowRepository.create({
                book,
                borrower: user,
                status: BorrowStatus.WAITING,
            });
            return this.borrowRepository.save(waiting);
        }

        book.isAvailable = false;
        await this.bookRepository.save(book);

        const borrow = this.borrowRepository.create({
            book,
            borrower: user,
            status: BorrowStatus.BORROWED,
        });
        return this.borrowRepository.save(borrow);
    }

    async returnBook(borrowId: number, userId: number): Promise<Borrow> {
        const borrow = await this.borrowRepository.findOne({
            where: { id: borrowId },
            relations: ["book", "borrower"],
        });

        if (!borrow) throw new NotFoundException("Borrow record not found");
        if (borrow.borrower.id !== userId) {
            throw new BadRequestException("You cannot return a book you didn’t borrow");
        }

        borrow.status = BorrowStatus.RETURNED;
        await this.borrowRepository.save(borrow);

        borrow.book.isAvailable = true;
        await this.bookRepository.save(borrow.book);

        return borrow;
    }

    async getUserBorrows(userId: number): Promise<Borrow[]> {
        return this.borrowRepository.find({
            where: {
                borrower: { id: userId },
                status: BorrowStatus.BORROWED,
            },
            relations: ["book", "borrower"],
            order: { id: "DESC" },
        });
    }

    async getBorrowedBooks(): Promise<Borrow[]> {
        return this.borrowRepository.find({
            where: { status: BorrowStatus.BORROWED },
            relations: ["book", "borrower"],
        });
    }

    async getReturnedBooks(): Promise<Borrow[]> {
        return this.borrowRepository.find({
            where: { status: BorrowStatus.RETURNED },
            relations: ["book", "borrower"],
        });
    }

    async getWaitingList(): Promise<Borrow[]> {
        return this.borrowRepository.find({
            where: { status: BorrowStatus.WAITING },
            relations: ["book", "borrower"],
        });
    }
}
