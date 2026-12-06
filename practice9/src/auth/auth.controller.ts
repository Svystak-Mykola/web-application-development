import { Controller, Post, Get, Body, HttpCode } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthDto } from './auth.dto';
import { Public, CurrentUser } from './auth.decorators';
import { UserEntity } from '../users/user.entity';
@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}
  @Public() @Post('register') register(@Body() dto: AuthDto) { return this.auth.register(dto); }
  @Public() @Post('login') @HttpCode(200) login(@Body() dto: AuthDto) { return this.auth.login(dto); }
  @Get('me') me(@CurrentUser() user: UserEntity) { return user; }
}
