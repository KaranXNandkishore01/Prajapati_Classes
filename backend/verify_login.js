import mongoose from 'mongoose';
import User from './models/User.js';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';

dotenv.config();

import fs from 'fs';

async function verify() {
  const log = (msg) => {
    console.log(msg);
    fs.appendFileSync('verification_result.txt', msg + '\n');
  };

  try {
    fs.writeFileSync('verification_result.txt', 'Starting Verification...\n');
    await mongoose.connect(process.env.MONGODB_URI);
    log('DB Connected');
    
    const email = 'hukumsinghji1203@gmail.com';
    const password = 'Karanbhai#1213';
    
    const user = await User.findOne({ email });
    if (!user) {
      log('USER NOT FOUND');
    } else {
      log('User found: ' + user.email + ' Role: ' + user.role);
      const isMatch = await bcrypt.compare(password, user.password);
      log('Password Match: ' + isMatch);
    }
    process.exit(0);
  } catch (err) {
    log('Error: ' + err.message);
    process.exit(1);
  }
}

verify();
