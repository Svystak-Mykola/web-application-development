import { IsEmail, IsString, MinLength, MaxLength } from 'class-validator';
export class AuthDto {
  @IsEmail() @MaxLength(254) email: string;
  @IsString() @MinLength(6) @MaxLength(72) password: string;
}
