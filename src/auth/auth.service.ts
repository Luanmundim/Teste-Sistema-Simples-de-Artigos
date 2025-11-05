import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { UserService } from '../users/user.service';
import * as bcrypt from 'bcrypt';
import { LoginDto, LoginResponseDto } from "./dto/login.dto";
@Injectable()
export class AuthService {
    constructor(
        private usersService: UserService,
        private jwtService: JwtService,
    ) { }
    async login(LoginDto: LoginDto): Promise<LoginResponseDto> {
        const user = await this.usersService.findByEmail(LoginDto.email);

        if (!user) {
            throw new UnauthorizedException('Invalid Email or password');
        }
        const isPasswordValid = await bcrypt.compare(LoginDto.password, user.password);

        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid Email or password');
        }

        const payload = {
            sub: user.id,
            email: user.email,
            permission: user.permission.name,
        }

        return {
            access_token: this.jwtService.sign(payload),
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                permission: user.permission.name
            }
        }
    }
    async validateUser(userId: string) {
        return this.usersService.findOne(userId)
    }
}