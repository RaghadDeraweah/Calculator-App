

import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { CalculatorModule } from './calculator/calculator.module';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    //MongooseModule.forRoot('mongodb://localhost:27017/myapp'),
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        uri: config.get<string>('MONGO_URI'),
      }),
    }),
    AuthModule,
    UsersModule,
    CalculatorModule,
  ],
})
export class AppModule {}