import { HttpCode, HttpStatus, Controller, Post, Body } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { LoginDto, LoginResponseDto } from "./dto/login.dto";
import {Public} from './decorators/public.decorator';

@Controller('auth')
    export class AuthController{
        constructor(private readonly authService: AuthService){}
        @Public()
        @Post('login')
        @HttpCode(HttpStatus.OK)
        async login(@Body() LoginDto:LoginDto): Promise<LoginResponseDto>{
            return this.authService.login(LoginDto);
        }
    }