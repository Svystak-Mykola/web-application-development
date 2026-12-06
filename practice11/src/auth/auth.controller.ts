import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { Controller, Post, Get, Body, HttpCode } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthDto } from './auth.dto';
import { Public, CurrentUser } from './auth.decorators';
import { UserEntity } from '../users/user.entity';
@ApiTags('Авторизація')
@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}
  @ApiOperation({ summary: 'Реєстрація' })
  @ApiResponse({ status: 201 })
  @ApiResponse({ status: 400 })
  @ApiResponse({ status: 409 })
  @Public() @Post('register') register(@Body() dto: AuthDto) { return this.auth.register(dto); }
  @ApiOperation({ summary: 'Вхід' })
  @ApiResponse({ status: 200 })
  @ApiResponse({ status: 400 })
  @ApiResponse({ status: 401 })
  @Public() @Post('login') @HttpCode(200) login(@Body() dto: AuthDto) { return this.auth.login(dto); }
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Профіль' })
  @ApiResponse({ status: 200 })
  @ApiResponse({ status: 401 })
  @Get('me') me(@CurrentUser() user: UserEntity) { return user; }
}
