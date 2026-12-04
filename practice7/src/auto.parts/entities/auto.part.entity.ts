import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

export enum PartCondition {
  NEW = 'NEW',
  REFURBISHED = 'REFURBISHED',
}

@Entity('auto_parts')
export class AutoPartEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 150 })
  title!: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price!: string;

  @Column({ type: 'varchar', length: 50 })
  oemCode!: string;

  @Column({ type: 'enum', enum: PartCondition, enumName: 'part_condition' })
  condition!: PartCondition;

  @Column({ type: 'varchar', length: 80 })
  carBrand!: string;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;
}
