import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { User } from '../../users/entity/user.entity';
import { Book } from '../../books/entity/book.entity';

@Entity()
export class Feedback {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User, (u) => u.feedbacks, { eager: true, onDelete: 'CASCADE' })
    user: User;   // 👈 kjo duhet të jetë "user"

    @ManyToOne(() => Book, (b) => b.feedbacks, { eager: true, onDelete: 'CASCADE' })
    book: Book;

    @Column({ type: 'int', default: 5 })
    rating: number;

    @Column({ type: 'text', nullable: true })
    comment: string | null;

    @CreateDateColumn()
    createdAt: Date;
}
