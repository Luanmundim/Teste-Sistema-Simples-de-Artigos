import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    UseGuards,
    HttpCode,
    HttpStatus,
    ParseUUIDPipe
} from '@nestjs/common';
import { ArticleService } from './articles.service';
import { CreateArticleDto, UpdateArticleDto } from './dto/article.dto';
import { Permissions } from '../auth/decorators/permissions.decorator';
import { PermissionGuard } from '../auth/guards/permission.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Controller('articles')
@UseGuards(PermissionGuard)
export class ArticleController {
    constructor(private readonly articlesService: ArticleService) { }

    @Post()
    @Permissions('admin', 'editor')
    async create(
        @Body() CreateArticleDto: CreateArticleDto,
        @CurrentUser() user: any,
    ) {
        return this.articlesService.create(CreateArticleDto, user)
    }

    @Get()
    @Permissions('admin', 'editor', 'reader')
    async findAll() {
        return this.articlesService.findAll();
    }

    @Get(':id')
    @Permissions('admin', 'editor', 'reader')
    async findOne(@Param('id', ParseUUIDPipe) id: string) {
        return this.articlesService.findOne(id)
    }

    @Patch(':id')
    @Permissions('admin', 'editor')
    async update(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() UpdateArticleDto: UpdateArticleDto,
        @CurrentUser() user: any,
    ) {
        return this.articlesService.update(id, UpdateArticleDto, user)
    }

    @Delete(':id')
    @Permissions('admin', 'editor')
    @HttpCode(HttpStatus.NO_CONTENT)
    async remove(
        @Param('id', ParseUUIDPipe) id: string,
        @CurrentUser() user: any,
    ) {
        await this.articlesService.remove(id, user);
    }
}