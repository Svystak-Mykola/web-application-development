import 'reflect-metadata';
import 'dotenv/config';
import { DataSource, DataSourceOptions } from 'typeorm';
import { join } from 'path';
import { AutoPartEntity } from '../auto-parts/entities/auto-part.entity';
import { CarModelEntity } from '../auto-parts/entities/car-model.entity';
import { SpecificationEntity } from '../auto-parts/entities/specification.entity';
import { UserEntity } from "../users/user.entity";
export const databaseOptions: DataSourceOptions = {
  type: 'postgres', host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 5433), username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres', database: process.env.DB_NAME || 'auto_parts_notifications',
  entities: [AutoPartEntity, CarModelEntity, SpecificationEntity, UserEntity],
  migrations: [join(__dirname, 'migrations', '*.{ts,js}')], synchronize: false,
};
export default new DataSource(databaseOptions);
