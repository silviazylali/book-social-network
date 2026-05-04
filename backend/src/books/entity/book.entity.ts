import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Borrow } from "../../borrowing/entity/borrow.entity";
import { Feedback } from "../../feedback/entity/feedback.entity";

@Entity()
export class Book {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @Column()
    author: string;

    @Column({ nullable: true })   // ✅ shtohet genre
    genre: string;


    @Column({ nullable: true })   // ✅ tani pranon edhe pa foto
    coverUrl?: string;

    @Column("text", { nullable: true })
    description?: string;

    @Column({ default: true })
    isAvailable: boolean;

    @OneToMany(() => Borrow, (borrow) => borrow.book)
    borrows: Borrow[];

    @OneToMany(() => Feedback, (feedback) => feedback.book)
    feedbacks: Feedback[];
}
