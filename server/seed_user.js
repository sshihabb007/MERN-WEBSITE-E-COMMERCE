const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/UserModel');

dotenv.config();

const seedUser = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected.');

    // Delete existing user if exists
    await User.deleteOne({ email: 'test@gmail.com' });

    const user = new User({
      name: 'Test User',
      email: 'test@gmail.com',
      password: 'password123',
    });

    await user.save();
    console.log('Test User Created Successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedUser();
