import { MigrationInterface, QueryRunner } from 'typeorm';
export class AddSpecifications1796500001000 implements MigrationInterface {
  async up(q: QueryRunner): Promise<void> {
    await q.query('CREATE TABLE specifications (id uuid PRIMARY KEY DEFAULT uuid_generate_v4(), name varchar(100) NOT NULL UNIQUE)');
    await q.query('CREATE TABLE auto_part_specifications (auto_part_id uuid NOT NULL REFERENCES auto_parts(id) ON DELETE CASCADE, specification_id uuid NOT NULL REFERENCES specifications(id) ON DELETE CASCADE, PRIMARY KEY(auto_part_id, specification_id))');
    await q.query('CREATE INDEX ON auto_part_specifications(auto_part_id)');
    await q.query('CREATE INDEX ON auto_part_specifications(specification_id)');
  }
  async down(q: QueryRunner): Promise<void> {
    await q.query('DROP TABLE auto_part_specifications');
    await q.query('DROP TABLE specifications');
  }
}
