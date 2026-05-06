const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/ProductModel');

dotenv.config();

const seedProducts = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected.');

        await Product.deleteMany();
        console.log('Cleared existing products.');

        const products = [
          {
            image: '../Image/xiaomi_redmi_note_4.jpg',
            name: 'Redmi Note 4',
            brand: 'xiaomi',
            description: 'Smartphone Redmi Note 4',
            price: 18000,
            countInStock: 996,
            Dimensions: '150 x 76 mm',
            OS: 'Android 7.0',
            Technology: '4G LTE',
            'Display Size': '5.5 inches',
            'Primary Camera': '16MP',
            'Internal Memory': '3GB RAM 32GB ROM'
          },
          {
            image: '../Image/note3.jpg',
            name: 'Xiaomi Redmi Note 3',
            brand: 'xiaomi',
            description: 'Smartphone Xiaomi Redmi Note 3',
            price: 18000,
            countInStock: 25,
            Dimensions: '150 x 76 x 8.7 mm',
            OS: 'Android 6.0',
            Technology: '4G LTE',
            'Display Size': '5.5 inches',
            'Primary Camera': '16MP',
            'Internal Memory': '32GB ROM'
          },
          {
            image: '../Image/oneplus5tvsiphonex-580x358.png',
            name: 'OnePlus 5T',
            brand: 'One+',
            description: 'Smartphone OnePlus 5T',
            price: 51900,
            countInStock: 47,
            Dimensions: '156.1 x 75 x 7.3 mm',
            OS: 'Android 7.1.1',
            Technology: '4G LTE',
            'Display Size': '6.01 inches',
            'Primary Camera': '16MP Dual',
            'Internal Memory': '128GB ROM 8GB RAM'
          },
          {
            image: '../Image/14149-9-1.jpg',
            name: 'Asus Zenfone 5 ZE620',
            brand: 'Asus',
            description: 'Smartphone Asus Zenfone 5 ZE620',
            price: 15000,
            countInStock: 70,
            Dimensions: '153 x 75.7 x 7.9 mm',
            OS: 'Android 8.0',
            Technology: '4G LTE',
            'Display Size': '6.2 inches',
            'Primary Camera': '12MP Dual',
            'Internal Memory': '64GB ROM 4GB RAM'
          },
          {
            image: '../Image/S8.jpg',
            name: 'Samsung Galaxy S8',
            brand: 'Sumsung',
            description: 'Smartphone Samsung Galaxy S8',
            price: 79900,
            countInStock: 70,
            Dimensions: '148.9 x 68.1 x 8 mm',
            OS: 'Android 7.0',
            Technology: '4G LTE',
            'Display Size': '5.8 inches',
            'Primary Camera': '12MP Dual Pixel',
            'Internal Memory': '64GB ROM 4GB RAM'
          },
          {
            image: '../Image/nokia_8-the_details-blue_polished.png.jpg',
            name: 'Nokia 8',
            brand: 'Nokia',
            description: 'Smartphone Nokia 8',
            price: 52999,
            countInStock: 25,
            Dimensions: '151.5 x 73.7 x 7.9 mm',
            OS: 'Android 7.1.1',
            Technology: '4G LTE',
            'Display Size': '5.3 inches',
            'Primary Camera': '13MP Dual',
            'Internal Memory': '128GB ROM 6GB RAM'
          }
        ];

        await Product.insertMany(products);
        console.log(`Inserted ${products.length} products!`);
        process.exit();
    } catch (error) {
        console.error('Error with import:', error);
        process.exit(1);
    }
};

seedProducts();
