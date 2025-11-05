import { DataSource } from 'typeorm';
import * as  bcrypt from 'bcrypt';
import { Permission } from '../../permissions/entities/permission.entity'
import { User } from '../../users/entities/user.entity';

export async function seedDatabase(dataSource: DataSource) {
    const permissionRepository = dataSource.getRepository(Permission);
    const userRepository = dataSource.getRepository(User);

    const existingPermissions = await permissionRepository.count();
    if (existingPermissions > 0) {
        console.log('Database already created!')
        return;
    }

    const adminPermissions = permissionRepository.create({
        name: 'admin',
        description: 'Administrator permission. Actions: Read, Create, Edit, and Delete articles and users!'
    });

    const editorPermissions = permissionRepository.create({
        name: 'editor',
        description: 'Editor permission. Actions: Read, Create, Edit, and Delete articles!'
    });

    const readerPermissions = permissionRepository.create({
        name: 'reader',
        description: 'Permission to read articles. Actions: Read Articles!'
    });

    await permissionRepository.save([adminPermissions, editorPermissions, readerPermissions])
    console.log('Permissions created successfully!')

    const hashedPassword = await bcrypt.hash('root', 10);

    const rootUser = userRepository.create({
        name: 'Root Admin',
        email: 'root@admin.com',
        password: hashedPassword,
        permission: adminPermissions,
    });

    await userRepository.save(rootUser);
    console.log('Root user created successfully!')
}