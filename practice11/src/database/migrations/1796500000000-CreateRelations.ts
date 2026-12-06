import { MigrationInterface, QueryRunner } from 'typeorm';
export class CreateRelations1796500000000 implements MigrationInterface {
  async up(q: QueryRunner): Promise<void> {
    await q.query('CREATE EXTENSION IF NOT EXISTS "uuid-ossp"');
    await q.query(`CREATE TABLE car_models (id uuid PRIMARY KEY DEFAULT uuid_generate_v4(), name varchar(100) NOT NULL UNIQUE)`);
    await q.query(`CREATE TYPE auto_parts_condition_enum AS ENUM ('NEW', 'REFURBISHED')`);
    await q.query(`CREATE TABLE auto_parts (id uuid PRIMARY KEY DEFAULT uuid_generate_v4(), title varchar(150) NOT NULL, price numeric(10,2) NOT NULL, "oemCode" varchar(50) NOT NULL, condition auto_parts_condition_enum NOT NULL, "carBrand" varchar(80) NOT NULL, car_model_id uuid NOT NULL REFERENCES car_models(id) ON DELETE CASCADE)`);
  }
  async down(q: QueryRunner): Promise<void> {
    await q.query('DROP TABLE auto_parts');
    await q.query('DROP TYPE auto_parts_condition_enum');
    await q.query('DROP TABLE car_models');
  }
}
