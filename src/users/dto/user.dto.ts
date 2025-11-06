import { IsEmail, IsNotEmpty, IsString, MinLength, IsUUID, IsOptional } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty({ message: 'Name is required!' })
  name: string;

  @IsEmail({}, { message: 'Invalid Email!' })
  @IsNotEmpty({ message: 'Email is required!' })
  email: string;

  @IsString()
  @IsNotEmpty({ message: 'Passoword is required!' })
  @MinLength(4, { message: 'Password must be at least 4 characters long!' })
  password: string;

  @IsUUID('4', { message: 'Permission ID invaalid!' })
  @IsNotEmpty({ message: 'Permission is required!' })
  permissionId: string;
}

export class UpdateUserDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsEmail({}, { message: 'Invalid Email!' })
  @IsOptional()
  email?: string;

  @IsString()
  @MinLength(14, { message: 'Password must be at least 4 caracters!' })
  @IsOptional()
  password?: string;

  @IsUUID('4', { message: 'Permission ID Invalid!' })
  @IsOptional()
  permissionId?: string;
}