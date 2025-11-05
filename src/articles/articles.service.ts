import { 
  Injectable, 
  NotFoundException,
  ForbiddenException 
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Article } from './entities/article.entity';
import { CreateArticleDto, UpdateArticleDto } from './dto/article.dto';
import { User } from '../users/entities/user.entity';

@Injectable()
export class ArticleService {
  constructor(
    @InjectRepository(Article)
    private articlesRepository: Repository<Article>,
  ) {}

  async create(createArticleDto: CreateArticleDto, author: User): Promise<Article> {
    const article = this.articlesRepository.create({
      title: createArticleDto.title,
      content: createArticleDto.content,
      author,
    });

    return this.articlesRepository.save(article);
  }

  async findAll(): Promise<Article[]> {
    return this.articlesRepository.find({
      relations: ['author', 'author.permission'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Article> {
    const article = await this.articlesRepository.findOne({
      where: { id },
      relations: ['author', 'author.permission'],
    });

    if (!article) {
      throw new NotFoundException('Article not found!');
    }

    return article;
  }

  async update(
    id: string, 
    updateArticleDto: UpdateArticleDto, 
    user: any
  ): Promise<Article> {
    const article = await this.findOne(id);

    if (article.author.id !== user.id && user.permission !== 'admin') {
      throw new ForbiddenException('You do not have permissions to edit this article!');
    }

    if (updateArticleDto.title) {
      article.title = updateArticleDto.title;
    }

    if (updateArticleDto.content) {
      article.content = updateArticleDto.content;
    }

    return this.articlesRepository.save(article);
  }

  async remove(id: string, user: any): Promise<void> {
    const article = await this.findOne(id);

    if (article.author.id !== user.id && user.permission !== 'admin') {
      throw new ForbiddenException('You do not have permissions to delete this article!');
    }

    await this.articlesRepository.remove(article);
  }

  async findByAuthor(authorId: string): Promise<Article[]> {
    return this.articlesRepository.find({
      where: { author: { id: authorId } },
      relations: ['author', 'author.permission'],
      order: { createdAt: 'DESC' },
    });
  }
}