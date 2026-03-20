import mongoose from 'mongoose';
import User from './models/User.js';
import dotenv from 'dotenv';

dotenv.config();

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/prajapati_classes');
    console.log('Connected to MongoDB for seeding...');

    let headmaster = await User.findOne({ role: 'headmaster' });
    if (!headmaster) {
      headmaster = new User({
        name: 'Mr. Hukum Singh Prajapati',
        email: 'hukumsinghji1203@gmail.com',
        password: 'Karanbhai#1213',
        role: 'headmaster'
      });
      await headmaster.save();
      console.log('Default Headmaster user created: hukumsinghji1203@gmail.com / Karanbhai#1213');
    } else {
      headmaster.email = 'hukumsinghji1203@gmail.com'.toLowerCase();
      headmaster.password = 'Karanbhai#1213';
      headmaster.name = 'Mr. Hukum Singh Prajapati';
      await headmaster.save();
      console.log('Headmaster user updated with new credentials: hukumsinghji1203@gmail.com / Karanbhai#1213');
    }

    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
};

seed();
