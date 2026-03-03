import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private userModel: Model<UserDocument>,
  ) {}

  async create(name: string, email: string, password: string) {
    const user = new this.userModel({ name, email, password });
    return user.save();
  }

  async findByEmail(email: string) {
    return this.userModel.findOne({ email });
  }
}