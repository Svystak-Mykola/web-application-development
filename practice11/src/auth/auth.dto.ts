import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength, MaxLength } from 'class-validator';
export class AuthDto {
  @ApiProperty({ description: 'Електронна пошта', example: 'mechanic@example.com' })
  @IsEmail() @MaxLength(254) email: string;
  @ApiProperty({ description: 'Пароль', example: 'MechanicTest123!', minLength: 6, maxLength: 72 })
  @IsString() @MinLength(6) @MaxLength(72) password: string;
}
