const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb+srv://luanvo10042004_db_user:Maicodon1@webnoithat.yrwqgxf.mongodb.net/webnoithat?retryWrites=true&w=majority&appName=webnoithat';

async function test() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected successfully!');
    process.exit(0);
  } catch (error) {
    console.log('❌ Connection failed:', error.message);
    process.exit(1);
  }
}

test();