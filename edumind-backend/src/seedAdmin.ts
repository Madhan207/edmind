import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User';

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/edumind');
    
    // Check if admin exists
    const existingAdmin = await User.findOne({ email: 'admin@edumind.com' });
    if (!existingAdmin) {
      await User.create({
        name: 'System Admin',
        email: 'admin@edumind.com',
        password: 'admin123',
        role: 'admin',
      });
      console.log('Admin account created successfully');
    } else {
      console.log('Admin account already exists.');
    }

    // Check if faculty exists
    const existingFaculty = await User.findOne({ email: 'faculty@edumind.com' });
    if (!existingFaculty) {
      await User.create({
        name: 'Dr. Jane Smith',
        email: 'faculty@edumind.com',
        password: 'faculty123',
        role: 'faculty',
        department: 'Computer Science',
      });
      console.log('Faculty account created successfully');
    }

    console.log('Seed process finished successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding admin:', error);
    process.exit(1);
  }
};

seedAdmin();
