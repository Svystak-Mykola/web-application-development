import { IsString, IsNotEmpty, IsNumber, IsPositive, Length, IsEnum, IsOptional } from 'class-validator';

import { PartCondition } from './create-auto-part.dto';

export class UpdateAutoPartDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  title?: string;

  @IsOptional()
  @IsNumber()
  @IsPositive()
  price?: number;

  @IsOptional()
  @IsString()
  @Length(6, 20)
  oemCode?: string;

  @IsOptional()
  @IsEnum(PartCondition)
  condition?: PartCondition;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  carBrand?: string;
}
