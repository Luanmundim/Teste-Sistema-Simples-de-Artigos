import { IsEmail, IsNotEmpty, IsString, MinLength, IsUUID, IsOptional } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty({ message: 'Nome é obrigatório' })
  name: string;

  @IsEmail({}, { message: 'Email inválido' })
  @IsNotEmpty({ message: 'Email é obrigatório' })
  email: string;

  @IsString()
  @IsNotEmpty({ message: 'Senha é obrigatória' })
  @MinLength(6, { message: 'Senha deve ter no mínimo 6 caracteres' })
  password: string;

  @IsUUID('4', { message: 'ID de permissão inválido' })
  @IsNotEmpty({ message: 'Permissão é obrigatória' })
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
  @MinLength(10, { message: 'Password must be at least 10 caracters!' })
  @IsOptional()
  password?: string;

  @IsUUID('4', { message: 'ID de permissão inválido' })
  @IsOptional()
  permissionId?: string;
}