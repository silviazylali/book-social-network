// src/feedback/feedback.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Feedback } from './entity/feedback.entity';
import { CreateFeedbackDto } from './dto/create-feedback.dto';
import { User } from '../users/entity/user.entity';
import { Book } from '../books/entity/book.entity';

@Injectable()
export class FeedbackService {
    constructor(
        @InjectRepository(Feedback)
        private readonly feedbackRepo: Repository<Feedback>,
        @InjectRepository(User)
        private readonly userRepo: Repository<User>,
        @InjectRepository(Book)
        private readonly bookRepo: Repository<Book>,
    ) { }

    async create(userId: number, bookId: number, dto: CreateFeedbackDto) {
        const user = await this.userRepo.findOne({ where: { id: userId } });
        if (!user) throw new NotFoundException('Përdoruesi nuk ekziston');

        const book = await this.bookRepo.findOne({ where: { id: bookId } });
        if (!book) throw new NotFoundException('Libri nuk ekziston');

        const fb = this.feedbackRepo.create({
            comment: dto.comment,
            rating: dto.rating,
            user,
            book,
        });
        return this.feedbackRepo.save(fb);
    }

    findAll() {
        return this.feedbackRepo.find({ relations: ['book', 'user'] });
    }

    async remove(id: number) {
        const found = await this.feedbackRepo.findOne({ where: { id } });
        if (!found) throw new NotFoundException('Feedback nuk u gjet');
        await this.feedbackRepo.remove(found);
        return { deleted: true };
    }

    async findByBook(bookId: number) {
        return this.feedbackRepo.find({
            where: { book: { id: bookId } },
            relations: ['book', 'user'],
        });
    }

    async findByUser(userId: number) {
        return this.feedbackRepo.find({
            where: { user: { id: userId } },
            relations: ['book', 'user'],
        });
    }
}
