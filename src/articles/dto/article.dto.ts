import { IsNotEmpty, IsString, MinLength, IsOptional } from "class-validator";

export class CreateArticleDto {
    @IsString()
    @IsNotEmpty({ message: 'Title required!' })
    @MinLength(3, { message: 'Title min length is 3 caracters' })
    title: string

    @IsString()
    @IsNotEmpty({ message: 'Content required!' })
    @MinLength(10, { message: 'Content min length is 10 caracters' })
    content: string
}

export class UpdateArticleDto {
    @IsString()
    @IsOptional()
    @MinLength(3, { message: 'Title min length is 3 caracters' })
    title?: string;

    @IsString()
    @IsOptional()
    @MinLength(10, { message: 'Content min length is 10 caracters' })
    content?: string

}