import { IsString, IsNotEmpty, IsNumber, IsPositive, Length, IsEnum, MaxLength, Max, ValidateIf } from 'class-validator';
import { PartCondition } from '../entities/auto.part.entity';

export class UpdateAutoPartDto {
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  title?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  @Max(99999999.99)
  price?: number;

  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @Length(6, 20)
  oemCode?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsEnum(PartCondition)
  condition?: PartCondition;

  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  carBrand?: string;

}
