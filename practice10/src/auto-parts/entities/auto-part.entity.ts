import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, ManyToMany, JoinColumn, JoinTable } from 'typeorm';
import { CarModelEntity } from './car-model.entity';
import { SpecificationEntity } from './specification.entity';
export enum PartCondition { NEW = 'NEW', REFURBISHED = 'REFURBISHED' }
@Entity('auto_parts')
export class AutoPartEntity {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ length: 150 }) title: string;
  @Column('decimal', { precision: 10, scale: 2 }) price: string;
  @Column({ length: 50 }) oemCode: string;
  @Column({ type: 'enum', enum: PartCondition }) condition: PartCondition;
  @Column({ length: 80 }) carBrand: string;
  @ManyToOne(() => CarModelEntity, model => model.autoParts, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'car_model_id' }) carModel: CarModelEntity;
  @ManyToMany(() => SpecificationEntity, spec => spec.autoParts, { cascade: true })
  @JoinTable({ name: 'auto_part_specifications', joinColumn: { name: 'auto_part_id' }, inverseJoinColumn: { name: 'specification_id' } }) specifications: SpecificationEntity[];
}
