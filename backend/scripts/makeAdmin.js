
const mongoose = require('mongoose');
const readline = require('readline/promises');
const { stdin: input, stdout: output } = require('process');

require('dotenv').config({
  path: require('path').join(__dirname, '..', '.env'),
});

const User = require('../models/User');

async function makeAdmin() {
  const rl = readline.createInterface({ input, output });

  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log('\nShopSphere Admin Setup\n');

    const email = (
      await rl.question('Enter the registered account email: ')
    ).trim().toLowerCase();

    const user = await User.findOne({ email });

    if (!user) {
      console.log('\nNo account found with that email.');
      return;
    }

    console.log(`\nAccount: ${user.name}`);
    console.log(`Email: ${user.email}`);
    console.log(`Current role: ${user.role}`);

    if (user.role === 'admin') {
      console.log('\nThis account is already an admin.');
      return;
    }

    const confirmation = await rl.question(
      '\nType MAKE ADMIN to confirm: '
    );

    if (confirmation.trim() !== 'MAKE ADMIN') {
      console.log('\nOperation cancelled.');
      return;
    }

    user.role = 'admin';
    await user.save();

    console.log('\nSuccess! Account promoted to admin.');
    console.log('Please log out and log in again on ShopSphere.');
  } catch (error) {
    console.error('\nAdmin setup failed:', error.message);
  } finally {
    rl.close();
    await mongoose.disconnect();
  }
}

makeAdmin();
