import {
    Controller,
    Get,
    Post,
    Body,
    Delete,
    Param,
    ParseIntPipe,
    UseGuards,
    Request,
} from "@nestjs/common";
import { FeedbackService } from "./feedback.service";
import { CreateFeedbackDto } from "./dto/create-feedback.dto";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";

@Controller("feedback")
@UseGuards(JwtAuthGuard) // të gjitha endpoint-et kërkojnë user të loguar
export class FeedbackController {
    constructor(private readonly feedbackService: FeedbackService) { }

    // 📌 Shto feedback për një libër (bookId nga path, userId nga JWT)
    @Post(":bookId")
    create(
        @Param("bookId", ParseIntPipe) bookId: number,
        @Body() createFeedbackDto: CreateFeedbackDto,
        @Request() req: any,
    ) {
        // ⚠️ kontrollo jwt.strategy.ts – nëse ke userId ose id
        const userId = req.user.userId || req.user.id;
        return this.feedbackService.create(userId, bookId, createFeedbackDto);
;
    }

    // 📌 Merr të gjitha feedback-et
    @Get()
    findAll() {
        return this.feedbackService.findAll();
    }

    // 📌 Merr feedback për një libër specifik
    @Get("book/:bookId")
    findByBook(@Param("bookId", ParseIntPipe) bookId: number) {
        return this.feedbackService.findByBook(bookId);
    }

    // 📌 Merr feedback të një përdoruesi specifik
    @Get("user/:userId")
    findByUser(@Param("userId", ParseIntPipe) userId: number) {
        return this.feedbackService.findByUser(userId);
    }

    // 📌 Fshi një feedback sipas id
    @Delete(":id")
    remove(@Param("id", ParseIntPipe) id: number) {
        return this.feedbackService.remove(id);
    }
}
