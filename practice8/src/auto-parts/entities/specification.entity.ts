import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from 'typeorm';
import { AutoPartEntity } from './auto-part.entity';
@Entity('specifications')
export class SpecificationEntity {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ length: 100, unique: true }) name: string;
  @ManyToMany(() => AutoPartEntity, part => part.specifications) autoParts: AutoPartEntity[];
}
