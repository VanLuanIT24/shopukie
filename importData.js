const mongoose = require('mongoose');
const Product = require('./models/product');
const User = require('./models/user');
const bcrypt = require('bcryptjs');

const MONGODB_URI = 'mongodb+srv://luanvo10042004_db_user:Maicodon1@webnoithat.yrwqgxf.mongodb.net/web02?retryWrites=true&w=majority&appName=webnoithat';

const productsData = [
  {
    "type": "Thực phẩm",
    "name": "Bánh gạo Hàn Quốc",
    "price": 45000,
    "image": "https://images.unsplash.com/photo-1587241321921-91a834d6d191?w=400",
    "brand": "Nongshim"
  },
  {
    "type": "Thực phẩm",
    "name": "Mì tương đen Samyang",
    "price": 35000,
    "image": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400",
    "brand": "Samyang"
  },
  {
    "type": "Thực phẩm",
    "name": "Kim chi cải thảo",
    "price": 85000,
    "image": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400",
    "brand": "CJ"
  },
  {
    "type": "Thực phẩm",
    "name": "Rong biển sấy",
    "price": 25000,
    "image": "https://images.unsplash.com/photo-1570194065650-47e672779f6e?w=400",
    "brand": "Haepyo"
  },
  {
    "type": "Thực phẩm",
    "name": "Bánh xốp Hàn Quốc",
    "price": 55000,
    "image": "https://images.unsplash.com/photo-1558961360-f153c118e1e1?w=400",
    "brand": "Lotte"
  },
  {
    "type": "Thực phẩm",
    "name": "Mì cay Hàn Quốc",
    "price": 28000,
    "image": "https://images.unsplash.com/photo-1612927601601-6638404737ce?w=400",
    "brand": "Paldo"
  },
  {
    "type": "Thực phẩm",
    "name": "Tương ớt Gochujang",
    "price": 65000,
    "image": "https://images.unsplash.com/photo-1596043225276-2afc36c76e4e?w=400",
    "brand": "Sempio"
  },
  {
    "type": "Thực phẩm",
    "name": "Bánh gạo lắc phô mai",
    "price": 48000,
    "image": "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400",
    "brand": "Orion"
  },
  {
    "type": "Mỹ phẩm",
    "name": "Kem dưỡng ẩm Innisfree",
    "price": 320000,
    "image": "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400",
    "brand": "Innisfree"
  },
  {
    "type": "Mỹ phẩm",
    "name": "Mặt nạ giấy Mediheal",
    "price": 15000,
    "image": "https://images.unsplash.com/photo-1570194065650-369c6dabff2d?w=400",
    "brand": "Mediheal"
  },
  {
    "type": "Mỹ phẩm",
    "name": "Son kem lì Etude House",
    "price": 280000,
    "image": "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400",
    "brand": "Etude House"
  },
  {
    "type": "Mỹ phẩm",
    "name": "Sữa rửa mặt Cosrx",
    "price": 180000,
    "image": "https://images.unsplash.com/photo-1556228578-6a4765b71d1c?w=400",
    "brand": "Cosrx"
  },
  {
    "type": "Mỹ phẩm",
    "name": "Kem chống nắng Missha",
    "price": 220000,
    "image": "https://images.unsplash.com/photo-1556228578-8606e6d5607c?w=400",
    "brand": "Missha"
  },
  {
    "type": "Mỹ phẩm",
    "name": "Toner dưỡng da",
    "price": 190000,
    "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400",
    "brand": "Laneige"
  },
  {
    "type": "Mỹ phẩm",
    "name": "Serum dưỡng trắng",
    "price": 450000,
    "image": "https://images.unsplash.com/photo-1631729371254-42c2892f1e4a?w=400",
    "brand": "Sulwhasoo"
  },
  {
    "type": "Đồ uống",
    "name": "Trà lúa mạch",
    "price": 30000,
    "image": "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400",
    "brand": "Ottogi"
  },
  {
    "type": "Đồ uống",
    "name": "Cà phê hòa tan Maxim",
    "price": 120000,
    "image": "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=400",
    "brand": "Maxim"
  },
  {
    "type": "Đồ uống",
    "name": "Nước ép nho",
    "price": 28000,
    "image": "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400",
    "brand": "Lotte"
  },
  {
    "type": "Đồ uống",
    "name": "Sữa chua uống Binggrae",
    "price": 15000,
    "image": "https://images.unsplash.com/photo-1567177662154-4de6c34b041c?w=400",
    "brand": "Binggrae"
  },
  {
    "type": "Đồ uống",
    "name": "Trà nhân sâm",
    "price": 65000,
    "image": "https://images.unsplash.com/photo-1597481499750-3e11b3e2c5e7?w=400",
    "brand": "KGC"
  },
  {
    "type": "Gia dụng",
    "name": "Nồi cơm điện Cuckoo",
    "price": 1250000,
    "image": "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400",
    "brand": "Cuckoo"
  },
  {
    "type": "Gia dụng",
    "name": "Bếp từ LG",
    "price": 850000,
    "image": "https://images.unsplash.com/photo-1609608538416-bc8c2b6d39c5?w=400",
    "brand": "LG"
  },
  {
    "type": "Gia dụng",
    "name": "Máy lọc không khí Samsung",
    "price": 2200000,
    "image": "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400",
    "brand": "Samsung"
  },
  {
    "type": "Gia dụng",
    "name": "Bàn ủi hơi nước Daewoo",
    "price": 450000,
    "image": "https://images.unsplash.com/photo-1585155917152-7d4cb70bc8f4?w=400",
    "brand": "Daewoo"
  },
  {
    "type": "Gia dụng",
    "name": "Máy xay sinh tố Hurom",
    "price": 680000,
    "image": "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400",
    "brand": "Hurom"
  },
  {
    "type": "Quần áo",
    "name": "Áo len cổ lọ",
    "price": 350000,
    "image": "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400",
    "brand": "Stylenanda"
  },
  {
    "type": "Quần áo",
    "name": "Quần jeans rách gối",
    "price": 420000,
    "image": "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400",
    "brand": "Chuu"
  },
  {
    "type": "Quần áo",
    "name": "Áo khoác dù",
    "price": 550000,
    "image": "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
    "brand": "Kangol"
  },
  {
    "type": "Quần áo",
    "name": "Váy liền công sở",
    "price": 380000,
    "image": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400",
    "brand": "Mixxmix"
  },
  {
    "type": "Quần áo",
    "name": "Áo thun basic",
    "price": 180000,
    "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
    "brand": "Covernat"
  },
  {
    "type": "Điện tử",
    "name": "Tai nghe không dây Samsung",
    "price": 890000,
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    "brand": "Samsung"
  },
  {
    "type": "Điện tử",
    "name": "Loa bluetooth LG",
    "price": 650000,
    "image": "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400",
    "brand": "LG"
  },
  {
    "type": "Điện tử",
    "name": "Sạc dự phòng Anker",
    "price": 320000,
    "image": "https://images.unsplash.com/photo-1609592810794-3cbcb1ef4d97?w=400",
    "brand": "Anker"
  },
  {
    "type": "Điện tử",
    "name": "Cáp sạc nhanh Baseus",
    "price": 85000,
    "image": "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400",
    "brand": "Baseus"
  },
  {
    "type": "Điện tử",
    "name": "Ốp lưng điện thoại Spigen",
    "price": 120000,
    "image": "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400",
    "brand": "Spigen"
  },
  {
    "type": "Sách",
    "name": "Sách học tiếng Hàn",
    "price": 95000,
    "image": "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400",
    "brand": "Darakwon"
  },
  {
    "type": "Sách",
    "name": "Truyện tranh Hàn Quốc",
    "price": 45000,
    "image": "https://images.unsplash.com/photo-1629992101753-56d196c8aabb?w=400",
    "brand": "Daewon"
  },
  {
    "type": "Khác",
    "name": "Bộ dụng cụ làm bánh",
    "price": 280000,
    "image": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400",
    "brand": "Kitchin"
  },
  {
    "type": "Khác",
    "name": "Túi vải Hàn Quốc",
    "price": 75000,
    "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
    "brand": "Artbox"
  }
];

async function createUsers() {
  const saltRounds = 10;
  const defaultPassword = await bcrypt.hash('defaultpassword', saltRounds);
  
  return [
    {
      "firstName": "Admin",
      "lastName": "User",
      "email": "luanvo.10042004@gmail.com",
      "password": defaultPassword,
      "isAdmin": true
    },
    {
      "firstName": "Minh",
      "lastName": "Nguyễn",
      "email": "minh.nguyen@example.com",
      "password": defaultPassword,
      "isAdmin": false
    },
    {
      "firstName": "Hương",
      "lastName": "Trần",
      "email": "huong.tran@example.com",
      "password": defaultPassword,
      "isAdmin": false
    },
    {
      "firstName": "Tuấn",
      "lastName": "Lê",
      "email": "tuan.le@example.com",
      "password": defaultPassword,
      "isAdmin": false
    },
    {
      "firstName": "Lan",
      "lastName": "Phạm",
      "email": "lan.pham@example.com",
      "password": defaultPassword,
      "isAdmin": false
    },
    {
      "firstName": "Hải",
      "lastName": "Võ",
      "email": "hai.vo@example.com",
      "password": defaultPassword,
      "isAdmin": false
    },
    {
      "firstName": "Anh",
      "lastName": "Đỗ",
      "email": "anh.do@example.com",
      "password": defaultPassword,
      "isAdmin": false
    },
    {
      "firstName": "Quỳnh",
      "lastName": "Hoàng",
      "email": "quynh.hoang@example.com",
      "password": defaultPassword,
      "isAdmin": false
    }
  ];
}

async function importData() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Product.deleteMany({});
    await User.deleteMany({});

    // Import products
    await Product.insertMany(productsData);
    console.log(`${productsData.length} products imported successfully`);

    // Create and import users
    const usersData = await createUsers();
    await User.insertMany(usersData);
    console.log(`${usersData.length} users imported successfully`);

    // Display summary
    const productCount = await Product.countDocuments();
    const userCount = await User.countDocuments();
    
    console.log('\n=== IMPORT SUMMARY ===');
    console.log(`Total Products: ${productCount}`);
    console.log(`Total Users: ${userCount}`);
    console.log('=====================\n');

    console.log('Data import completed successfully!');
    console.log('\nAdmin login credentials:');
    console.log('Email: luanvo.10042004@gmail.com');
    console.log('Password: defaultpassword');
    
    process.exit(0);
  } catch (error) {
    console.error('Error importing data:', error);
    process.exit(1);
  }
}

importData();