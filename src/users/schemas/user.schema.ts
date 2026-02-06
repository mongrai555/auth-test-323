import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({ timestamps: true })
export class User {
    @Prop({ required: true, unique: true, lowercase: true, trim: true, index: true }) //ห้ามซ้ำ, ห้ามว่าง, แปลงเป็นตัวพิมพ์เล็ก, ตัดช่องว่างข้างหน้า-หลัง, สร้างดัชนี
    email: string;

    @Prop({ required: true, select: false }) //ห้ามว่างและห้ามดึงไปแสดงผล
    passwordHash: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
