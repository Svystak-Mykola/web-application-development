import { Injectable, ConflictException, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, QueryFailedError } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UserEntity, Role } from '../users/user.entity';
import { AuthDto } from './auth.dto';
@Injectable()
export class AuthService {
  constructor(@InjectRepository(UserEntity) private users: Repository<UserEntity>, private jwt: JwtService) {}
  async register(dto: AuthDto) {
    const email = dto.email.toLowerCase();
    if (Buffer.byteLength(dto.password) > 72) throw new BadRequestException('Password exceeds 72 bytes');
    if (await this.users.findOneBy({ email })) throw new ConflictException('Email already exists');
    const passwordHash = await bcrypt.hash(dto.password, 10);
    try {
      const { id, role, createdAt } = await this.users.save(this.users.create({ email, passwordHash, role: Role.DRIVER }));
      return { id, email, role, createdAt };
    } catch (error) {
      if (error instanceof QueryFailedError && (error.driverError as any).code === '23505') throw new ConflictException('Email already exists');
      throw error;
    }
  }
  async login(dto: AuthDto) {
    const user = await this.users.createQueryBuilder('user').addSelect('user.passwordHash').where('user.email = :email', { email: dto.email.toLowerCase() }).getOne();
    if (!user || Buffer.byteLength(dto.password) > 72 || !(await bcrypt.compare(dto.password, user.passwordHash))) throw new UnauthorizedException('Невірні облікові дані');
    return { accessToken: await this.jwt.signAsync({ sub: user.id, email: user.email, role: user.role }) };
  }
}
