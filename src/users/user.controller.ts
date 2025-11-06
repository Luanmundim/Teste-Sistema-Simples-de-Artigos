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
    ParseUUIDPipe,
    ClassSerializerInterceptor,
    UseInterceptors
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto, UpdateUserDto } from './dto/user.dto';
import { Permissions } from '../auth/decorators/permissions.decorator';
import { PermissionGuard } from '../auth/guards/permission.guard';


@Controller('users')
@UseGuards(PermissionGuard)
@UseInterceptors(ClassSerializerInterceptor)
export class UserController {
    constructor(private readonly usersService: UserService) { }

    @Post()
    @Permissions('admin')
    async create(@Body() CreateUserDto: CreateUserDto) {
        return this.usersService.create(CreateUserDto);
    }

    @Get()
    @Permissions('admin')
    async findAll() {
        return this.usersService.findAll();
    }

    @Patch(':id')
    @Permissions('admin')
    async update(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() UpdateUserDto: UpdateUserDto,
    ) {
        return this.usersService.update(id, UpdateUserDto)
    }

    @Delete(':id')
    @Permissions('admin')
    @HttpCode(HttpStatus.NO_CONTENT)
    async remove(@Param('id', ParseUUIDPipe) id: string) {
        await this.usersService.remove(id);
    }
}