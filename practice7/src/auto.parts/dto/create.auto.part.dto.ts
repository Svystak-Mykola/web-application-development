import { IsString, IsNotEmpty, IsNumber, IsPositive, Length, IsEnum, MaxLength, Max } from 'class-validator';
import { PartCondition } from '../entities/auto.part.entity';

export class CreateAutoPartDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  title!: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  @Max(99999999.99)
  price!: number;

  @IsString()
  @Length(6, 20)
  oemCode!: string;

  @IsEnum(PartCondition)
  condition!: PartCondition;

  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  carBrand!: string;

}
