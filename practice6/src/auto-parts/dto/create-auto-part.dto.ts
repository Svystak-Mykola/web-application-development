import { IsString, IsNotEmpty, IsNumber, IsPositive, Length, IsEnum } from 'class-validator';

export enum PartCondition {
  NEW = 'NEW',
  REFURBISHED = 'REFURBISHED',
}

export class CreateAutoPartDto {
  @IsString()
  @IsNotEmpty()
  title!: string;

  @IsNumber()
  @IsPositive()
  price!: number;

  @IsString()
  @Length(6, 20)
  oemCode!: string;

  @IsEnum(PartCondition)
  condition!: PartCondition;

  @IsString()
  @IsNotEmpty()
  carBrand!: string;
}
