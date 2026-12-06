import { MigrationInterface, QueryRunner } from 'typeorm';
export class CreateUsers1796500002000 implements MigrationInterface {
  async up(q: QueryRunner): Promise<void> {
    await q.query(`CREATE TYPE users_role_enum AS ENUM ('ADMIN','MECHANIC','DRIVER')`);
    await q.query(`CREATE TABLE users (id uuid PRIMARY KEY DEFAULT uuid_generate_v4(), email varchar NOT NULL UNIQUE, "passwordHash" varchar NOT NULL, role users_role_enum NOT NULL DEFAULT 'DRIVER', "createdAt" timestamp NOT NULL DEFAULT now(), "updatedAt" timestamp NOT NULL DEFAULT now())`);
  }
  async down(q: QueryRunner): Promise<void> {
    await q.query('DROP TABLE users');
    await q.query('DROP TYPE users_role_enum');
  }
}
