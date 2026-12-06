import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { AutoPartEntity } from './auto-part.entity';
@Entity('car_models')
export class CarModelEntity {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ length: 100, unique: true }) name: string;
  @OneToMany(() => AutoPartEntity, part => part.carModel) autoParts: AutoPartEntity[];
}
