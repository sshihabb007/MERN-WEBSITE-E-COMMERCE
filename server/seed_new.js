const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/ProductModel');

dotenv.config();

const seedNewProducts = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected.');

        const products = [
          {
            image: '../Image/iphone_17_pro_max.png',
            name: 'iPhone 17 Pro Max',
            brand: 'Apple',
            description: 'The ultimate iPhone with titanium design and A19 Pro chip.',
            price: 159900,
            countInStock: 120,
            Dimensions: '160.7 x 77.6 x 7.85 mm',
            OS: 'iOS 19',
            Technology: '5G',
            'Display Size': '6.9 inches Super Retina XDR',
            'Primary Camera': '48MP Triple Camera System',
            'Internal Memory': '1TB ROM 8GB RAM'
          },
          {
            image: '../Image/samsung_s26_ultra.png',
            name: 'Samsung Galaxy S26 Ultra',
            brand: 'Sumsung',
            description: 'The most powerful Galaxy with AI built-in and S-Pen.',
            price: 145900,
            countInStock: 85,
            Dimensions: '162.3 x 79.0 x 8.6 mm',
            OS: 'Android 16',
            Technology: '5G',
            'Display Size': '6.8 inches Dynamic AMOLED',
            'Primary Camera': '200MP Quad Camera System',
            'Internal Memory': '512GB ROM 12GB RAM'
          },
          {
            image: '../Image/google_pixel_10_pro.png',
            name: 'Google Pixel 10 Pro',
            brand: 'Google',
            description: 'The best AI camera on a smartphone.',
            price: 125000,
            countInStock: 40,
            Dimensions: '162.6 x 76.5 x 8.8 mm',
            OS: 'Android 16',
            Technology: '5G',
            'Display Size': '6.7 inches LTPO OLED',
            'Primary Camera': '50MP Triple Camera System',
            'Internal Memory': '256GB ROM 12GB RAM'
          },
          {
            image: '../Image/oneplus_13.png',
            name: 'OnePlus 13',
            brand: 'One+',
            description: 'Fast and smooth performance with Hasselblad cameras.',
            price: 89000,
            countInStock: 150,
            Dimensions: '163.3 x 75.3 x 8.8 mm',
            OS: 'OxygenOS 15',
            Technology: '5G',
            'Display Size': '6.8 inches Fluid AMOLED',
            'Primary Camera': '50MP Triple Camera System',
            'Internal Memory': '512GB ROM 16GB RAM'
          },
          {
            image: '../Image/xiaomi_15_pro.png',
            name: 'Xiaomi 15 Pro',
            brand: 'xiaomi',
            description: 'Leica co-engineered cameras with stunning design.',
            price: 95000,
            countInStock: 200,
            Dimensions: '161.4 x 75.3 x 8.5 mm',
            OS: 'HyperOS',
            Technology: '5G',
            'Display Size': '6.73 inches LTPO AMOLED',
            'Primary Camera': '50MP Triple Leica Camera',
            'Internal Memory': '512GB ROM 16GB RAM'
          },
          {
            image: '../Image/sony_xperia_1_vii.png',
            name: 'Sony Xperia 1 VII',
            brand: 'Sony',
            description: 'Professional grade cameras and 4K display.',
            price: 135000,
            countInStock: 20,
            Dimensions: '165 x 71 x 8.3 mm',
            OS: 'Android 16',
            Technology: '5G',
            'Display Size': '6.5 inches 4K OLED',
            'Primary Camera': '48MP Triple Exmor T',
            'Internal Memory': '512GB ROM 12GB RAM'
          },
          {
            image: '../Image/asus_rog_phone_9.png',
            name: 'Asus ROG Phone 9',
            brand: 'Asus',
            description: 'The ultimate gaming smartphone with 165Hz display.',
            price: 115000,
            countInStock: 60,
            Dimensions: '173 x 77 x 10.3 mm',
            OS: 'Android 15 ROG UI',
            Technology: '5G',
            'Display Size': '6.78 inches AMOLED 165Hz',
            'Primary Camera': '50MP Triple Camera',
            'Internal Memory': '1TB ROM 24GB RAM'
          }
        ];

        // Delete existing products with these names just in case it's run twice
        for (const p of products) {
            await Product.deleteOne({ name: p.name });
        }

        await Product.insertMany(products);
        console.log(`Inserted ${products.length} NEW products!`);
        process.exit();
    } catch (error) {
        console.error('Error with import:', error);
        process.exit(1);
    }
};

seedNewProducts();
