import { IsString, IsNotEmpty, IsNumber, Min, Max, IsEnum, IsUUID, IsArray, IsOptional, MaxLength, ArrayUnique } from 'class-validator';
import { PartCondition } from './entities/auto-part.entity';
import { PartialType } from "@nestjs/mapped-types";
export class CreateAutoPartDto {
  @IsString() @IsNotEmpty() @MaxLength(150) title: string;
  @IsNumber({ maxDecimalPlaces: 2 }) @Min(0) @Max(99999999.99) price: number;
  @IsString() @IsNotEmpty() @MaxLength(50) oemCode: string;
  @IsEnum(PartCondition) condition: PartCondition;
  @IsString() @IsNotEmpty() @MaxLength(80) carBrand: string;
  @IsUUID() carModelId: string;
  @IsOptional() @IsArray() @ArrayUnique() @IsString({ each: true }) @IsNotEmpty({ each: true }) @MaxLength(100, { each: true }) specifications?: string[];
}
export class CreateCarModelDto {
  @IsString() @IsNotEmpty() @MaxLength(100) name: string;
}

export class UpdateAutoPartDto extends PartialType(CreateAutoPartDto) {}
