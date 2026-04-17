require('dotenv').config({ path: './.env' });
const mongoose = require('mongoose');
const connectDB = require('./src/config/db');
const Admin = require('./src/models/Admin');

const seedAdmin = async () => {
  try {
    await connectDB();

    const adminExists = await Admin.findOne({ username: 'admin' });

    if (adminExists) {
      console.log('Admin already exists');
      process.exit(0);
    }

    const admin = await Admin.create({
      username: 'admin',
      password: 'password123' // They should change this upon deployment
    });

    console.log('Admin seeded successfully:', admin.username);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding admin', error);
    process.exit(1);
  }
};

seedAdmin();
