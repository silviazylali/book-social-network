import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Borrow } from "../../borrowing/entity/borrow.entity";
import { Feedback } from "../../feedback/entity/feedback.entity";

@Entity("users")
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    firstName: string;

    @Column()
    lastName: string;

    @Column({ unique: true })
    email: string;

    @Column()
    password: string;

    // roli (admin ose user)
    @Column({ default: "user" })
    role: string;

    @OneToMany(() => Borrow, (borrow) => borrow.borrower)
    borrows: Borrow[];

    @OneToMany(() => Feedback, (feedback) => feedback.user)
    feedbacks: Feedback[];
}
