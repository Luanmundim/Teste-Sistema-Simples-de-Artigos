import { Module, OnModuleInit } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { APP_GUARD } from '@nestjs/core';
import { UserModule } from './users/user.module';
import { ArticleModule } from './articles/article.module';
import { AuthModule } from './auth/auth.module';
import { PermissionModule } from './permissions/permission.module';
import { JwtAuthGuard } from './auth/guards/jwt.auth.guard';
import { DataSource } from 'typeorm';
import { seedDatabase } from './database/seeds/seed';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get('DB_HOST'),
        port: configService.get('DB_PORT'),
        username: configService.get('DB_USERNAME'),
        password: configService.get('DB_PASSWORD'),
        database: configService.get('DB_DATABASE'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        migrations: [__dirname + '/database/migrations/*{.ts,.js}'],
        synchronize: false,
        logging: configService.get('NODE_ENV') === 'development',
      }),
      inject: [ConfigService],
    }),

    PermissionModule,
    UserModule,
    ArticleModule,
    AuthModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
})
export class AppModule implements OnModuleInit {
  constructor(private dataSource: DataSource) { }

  async onModuleInit() {
    await this.runMigrationsAndSeeds();
  }

  private async runMigrationsAndSeeds() {
    try {
      console.log('Running migrations.');
      await this.dataSource.runMigrations();
      console.log('Migrations completed!');

      console.log('Seeding database');
      await seedDatabase(this.dataSource);
      console.log('Database seeded!');
    } catch (error) {
      console.error('Error during initialization:', error);
    }
  }
}