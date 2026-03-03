import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UsersModule } from 'src/users/users.module';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtStrategy } from './jwt.strategy';

@Module({
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
  imports: [
    UsersModule, 
    ConfigModule,
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
      secret: config.get<string>('JWT_SECRET', 'fallback_secret'),
      signOptions: {
        expiresIn: config.get<number>('JWT_EXPIRES_IN', 3600),
      },
      }),
    }),
    /*JwtModule.register({
       secret: 'raghad12345',
       signOptions: {expiresIn:'3h'}
      })*/
  ]
})
export class AuthModule {}
