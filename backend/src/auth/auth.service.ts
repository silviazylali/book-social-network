import { Injectable, UnauthorizedException, BadRequestException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "../users/entity/user.entity";
import { RegisterDto } from "./dto/register.dto";
import { LoginDto } from "./dto/login.dto";
import * as bcrypt from "bcrypt";
import * as jwt from "jsonwebtoken";

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) { }

    async register(dto: RegisterDto) {
        const { firstName, lastName, email, password, role } = dto;

        const existing = await this.userRepository.findOne({ where: { email } });
        if (existing) {
            throw new BadRequestException("Email already exists");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = this.userRepository.create({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            role: role || "user",
        });

        return this.userRepository.save(user);
    }

    async login(dto: LoginDto) {
        const { email, password } = dto;
        const user = await this.userRepository.findOne({ where: { email } });

        if (!user) throw new UnauthorizedException("Invalid credentials");

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) throw new UnauthorizedException("Invalid credentials");

        if (!process.env.JWT_SECRET) {
            throw new Error("❌ JWT_SECRET is missing in .env");
        }

        const payload = { sub: user.id, email: user.email, role: user.role };


        const access_token = jwt.sign(payload, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN || "1h",
        });

        return { access_token, role: user.role };
    }
}
