import { MigrationInterface, QueryRunner, Table, TableForeignKey } from 'typeorm';

export class CreateArticlesTable17619340382824 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'articles',
        columns: [
          {
            name: 'id',
            type: 'varchar',
            length: '36',
            isPrimary: true,
          },
          {
            name: 'title',
            type: 'varchar',
            length: '255',
          },
          {
            name: 'content',
            type: 'text',
          },
          {
            name: 'author_id',
            type: 'varchar',
            length: '36',
          },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
          {
            name: 'updated_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
            onUpdate: 'CURRENT_TIMESTAMP',
          },
        ],
      }),
      true,
    );

    await queryRunner.createForeignKey(
      'articles',
      new TableForeignKey({
        columnNames: ['author_id'],
        referencedColumnNames: ['id'],
        referencedTableName: 'users',
        onDelete: 'CASCADE',
      }),
    );

    // Índices para melhor performance
    await queryRunner.query(
      `CREATE INDEX IDX_articles_author_id ON articles (author_id)`,
    );
    await queryRunner.query(
      `CREATE INDEX IDX_articles_created_at ON articles (created_at)`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IDX_articles_created_at ON articles`);
    await queryRunner.query(`DROP INDEX IDX_articles_author_id ON articles`);

    const table = await queryRunner.getTable('articles');
    if (table) {
      const foreignKey = table.foreignKeys.find(
        fk => fk.columnNames.indexOf('author_id') !== -1,
      );
      if (foreignKey) {
        await queryRunner.dropForeignKey('articles', foreignKey);
      }
    }
    await queryRunner.dropTable('articles');
  }
}