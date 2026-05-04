import {
    Controller,
    Get,
    Post,
    Body,
    UseGuards,
    Param,
    ParseIntPipe,
    Delete,
    UploadedFile,
    UseInterceptors,
} from "@nestjs/common";
import { BooksService } from "./books.service";
import { Book } from "./entity/book.entity";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { RolesGuard } from "../auth/guards/roles.guard";
import { Roles } from "../auth/decorators/roles-decorator";
import { FileInterceptor } from "@nestjs/platform-express";
import { diskStorage } from "multer";
import { extname } from "path";
import type { Express } from "express";  // ✅ për Multer types

@Controller("books")
export class BooksController {
    constructor(private readonly booksService: BooksService) { }

    @Get()
    findAll() {
        return this.booksService.findAll();
    }

    @Get(":id")
    findOne(@Param("id", ParseIntPipe) id: number) {
        return this.booksService.findOne(id);
    }

    @Post()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles("admin")
    @UseInterceptors(
        FileInterceptor("cover", {
            storage: diskStorage({
                destination: "./assets/covers",
                filename: (req, file, cb) => {
                    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
                    const ext = extname(file.originalname);
                    cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
                },
            }),
        })
    )
    create(
        @Body() bookData: Partial<Book>,
        @UploadedFile() file: Express.Multer.File,
    ) {
        const coverUrl = file ? `/assets/covers/${file.filename}` : undefined;
        return this.booksService.create({ ...bookData, coverUrl });
    }

    @Delete(":id")
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles("admin")
    remove(@Param("id", ParseIntPipe) id: number) {
        return this.booksService.remove(id);
    }
}
