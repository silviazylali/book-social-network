import { Controller, Post, Param, Req, UseGuards, Get } from "@nestjs/common";
import { BorrowingService } from "./borrowing.service";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";

@Controller("borrowing")
export class BorrowingController {
    constructor(private readonly borrowingService: BorrowingService) { }

    @UseGuards(JwtAuthGuard)
    @Post("borrow/:bookId")
    async borrowBook(@Param("bookId") bookId: number, @Req() req) {
        console.log("🔑 borrow request user:", req.user);
        return this.borrowingService.borrowBook(bookId, req.user.userId);
    }

    @UseGuards(JwtAuthGuard)
    @Post("return/:borrowId")
    async returnBook(@Param("borrowId") borrowId: number, @Req() req) {
        console.log("🔑 return request user:", req.user);
        return this.borrowingService.returnBook(borrowId, req.user.userId);
    }

    @UseGuards(JwtAuthGuard)
    @Get("borrowed")
    async myBorrows(@Req() req) {
        console.log("🔑 borrowed user:", req.user);
        return this.borrowingService.getUserBorrows(req.user.userId);
    }

    @Get("borrowed")
    async getBorrowed() {
        return this.borrowingService.getBorrowedBooks();
    }

    @Get("returned")
    async getReturned() {
        return this.borrowingService.getReturnedBooks();
    }

    @Get("waiting")
    async getWaiting() {
        return this.borrowingService.getWaitingList();
    }
}
