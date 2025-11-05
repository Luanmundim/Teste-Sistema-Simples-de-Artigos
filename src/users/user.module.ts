import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { User } from './entities/user.entity';
import { PermissionModule } from '../permissions/permission.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([User]),
        PermissionModule,
    ],
    controllers: [UserController],
    providers: [UserService],
    exports: [UserService],
})

export class UserModule { }