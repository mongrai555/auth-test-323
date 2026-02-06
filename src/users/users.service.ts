import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
    constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) { }

    findByEmail(email: string) {
        return this.userModel.findOne({ email }).exec(); //เช็คว่าอีเมลซ้ำมั้ย
    }

    findByEmailWithPassword(email: string) {
        return this.userModel.findOne({ email }).select('+passwordHash').exec(); //ดึงรหัสผ่านมาใช้เพื่อตรวจสอบตอนล็อกอิน
    }

    create(data: { email: string; passwordHash: string }) {
        return this.userModel.create(data); //สร้างผู้ใช้ใหม่
    }
}
