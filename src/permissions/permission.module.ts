import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PermissionService } from './permission.service';
import { PermissionsController } from './permission.controller';
import { Permission } from './entities/permission.entity';


@Module({
    imports: [TypeOrmModule.forFeature([Permission])],
    controllers: [PermissionsController],
    providers: [PermissionService],
    exports: [PermissionService, TypeOrmModule],
})

export class PermissionModule { }