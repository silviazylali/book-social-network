import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Book } from "./entity/book.entity";

@Injectable()
export class BooksService {
    constructor(
        @InjectRepository(Book)
        private readonly bookRepository: Repository<Book>,
    ) { }

    async create(bookData: Partial<Book>): Promise<Book> {
        const book = this.bookRepository.create(bookData);
        return this.bookRepository.save(book);
    }

    async findAll(): Promise<Book[]> {
        return this.bookRepository.find({ relations: ["borrows", "feedbacks"] });
    }

    async findOne(id: number): Promise<Book> {
        const book = await this.bookRepository.findOne({ where: { id } });
        if (!book) throw new NotFoundException(`Book with ID ${id} not found`);
        return book;
    }

    async remove(id: number): Promise<{ message: string }> {
        const book = await this.bookRepository.findOne({ where: { id } });
        if (!book) throw new NotFoundException(`Book with ID ${id} not found`);
        await this.bookRepository.remove(book);
        return { message: "✅ Book deleted successfully" };
    }
}
