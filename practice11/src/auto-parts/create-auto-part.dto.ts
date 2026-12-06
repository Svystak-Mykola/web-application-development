import { IsString, IsNotEmpty, IsNumber, Min, Max, IsEnum, IsUUID, IsArray, IsOptional, MaxLength, MinLength, ArrayUnique } from 'class-validator';
import { PartCondition } from './entities/auto-part.entity';
import { PartialType, ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
export class CreateAutoPartDto {
  @ApiProperty({ description: 'Назва запчастини', example: 'Гальмівні колодки', maxLength: 150 })
  @IsString() @IsNotEmpty() @MaxLength(150) title: string;
  @ApiProperty({ description: 'Ціна у гривнях', example: 1850, minimum: 0, maximum: 99999999.99 })
  @IsNumber({ maxDecimalPlaces: 2 }) @Min(0) @Max(99999999.99) price: number;
  @ApiProperty({ description: 'OEM-код', example: '5Q0698151', minLength: 5, maxLength: 50 })
  @IsString() @IsNotEmpty() @MinLength(5) @MaxLength(50) oemCode: string;
  @ApiProperty({ description: 'Стан', enum: PartCondition, example: PartCondition.NEW })
  @IsEnum(PartCondition) condition: PartCondition;
  @ApiProperty({ description: 'Марка автомобіля', example: 'Volkswagen' })
  @IsString() @IsNotEmpty() @MaxLength(80) carBrand: string;
  @ApiProperty({ description: 'ID моделі', format: 'uuid', example: '144f1916-b931-4a70-a7fa-96d0c7c6a74c' })
  @IsUUID() carModelId: string;
  @ApiPropertyOptional({ description: 'Характеристики', type: [String], example: ['Brake system', 'Front axle'] })
  @IsOptional() @IsArray() @ArrayUnique() @IsString({ each: true }) @IsNotEmpty({ each: true }) @MaxLength(100, { each: true }) specifications?: string[];
}
export class CreateCarModelDto {
  @ApiProperty({ description: 'Назва моделі', example: 'Volkswagen Golf VII' })
  @IsString() @IsNotEmpty() @MaxLength(100) name: string;
}

export class UpdateAutoPartDto extends PartialType(CreateAutoPartDto) {}
