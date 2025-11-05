import {
    IsEmail,
    IsEmpty,
    IsNotEmpty,
    IsString,
    MinLength,
} from 'class-validator';

export class LoginDto {
    @IsEmail({}, { message: 'Invalid E-mail!' })
    @IsNotEmpty({ message: 'Email is required!' })
    email: string

    @IsString()
    @IsNotEmpty({ message: 'Password is required!' })
    @MinLength(10, { message: 'Password must be at least 10 characters long!' })
    password: string
}

export class LoginResponseDto {
    access_token: string;
    user: {
        id: string,
        name: string,
        email: string;
        permission: string;
    }
}