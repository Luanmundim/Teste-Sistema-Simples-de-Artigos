import {
    Controller,
    Get,
    Param,
    UseGuards,
    ParseUUIDPipe
} from '@nestjs/common';
import { PermissionService } from './permission.service';
import { Permissions } from '../auth/decorators/permissions.decorator';
import { PermissionGuard } from '../auth/guards/permission.guard';

@Controller('permissions')
@UseGuards(PermissionGuard)
export class PermissionsController {
    constructor(private readonly permissionsService: PermissionService) { }

    @Get()
    @Permissions('admin')
    async findAll() {
        return this.permissionsService.findAll();
    }

    @Get(':id')
    @Permissions('admin')
    async findOne(@Param('id', ParseUUIDPipe) id: string) {
        return this.permissionsService.findOne(id);
    }
}