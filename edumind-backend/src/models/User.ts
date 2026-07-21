import mongoose, { Document, Schema } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string; // Optional for OAuth
  role: 'student' | 'faculty' | 'admin';
  avatar?: string;
  department?: string;
  course?: string;
  yearOfStudy?: string;
  isOnboarded?: boolean;
  cgpa?: number;
  attendance?: number;
  matchPassword(enteredPassword: string): Promise<boolean>;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String }, // Required for local auth, not for google auth
    role: { 
      type: String, 
      enum: ['student', 'faculty', 'admin'], 
      default: 'student' 
    },
    avatar: { type: String, default: '' },
    department: { type: String },
    course: { type: String },
    yearOfStudy: { type: String },
    isOnboarded: { type: Boolean, default: false },
    cgpa: { type: Number, default: 8.5 },
    attendance: { type: Number, default: 80 },
  },
  { timestamps: true }
);

userSchema.methods.matchPassword = async function (enteredPassword: string) {
  if (!this.password) return false;
  return await bcrypt.compare(enteredPassword, this.password);
};

// Encrypt password before saving
userSchema.pre('save', async function () {
  if (!this.isModified('password')) {
    return;
  }

  if (this.password) {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  }
});

const User = mongoose.model<IUser>('User', userSchema);

export default User;
