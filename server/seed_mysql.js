const mysql = require('mysql2/promise');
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

        // Connect to local MySQL XAMPP
        const connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'project'
        });
        
        console.log('MySQL Connected.');

        const [rows] = await connection.execute('SELECT * FROM `mobile feature`');
        
        const products = rows.map(row => ({
            image: row.Image,
            name: row.Model,
            brand: row.Brand,
            description: 'Smartphone ' + row.Model,
            Dimensions: row.Dimensions,
            Weight: row.Weight,
            'Body Build': row['Body Build'],
            Sim: row.Sim,
            Technology: row.Technology,
            'Display Type': row['Display Type'],
            'Display Size': row['Display Size'],
            'Display Protection': row['Display Protection'],
            Multitouch: row.Multitouch,
            OS: row.OS,
            Chipset: row.Chipset,
            CPU: row.CPU,
            GPU: row.GPU,
            'Card Slort': row['Card Slort'],
            'Internal Memory': row['Internal Memory'],
            'Primary Camera': row['Primary Camera'],
            'Camera Feature': row['Camera Feature'],
            'Video Quality': row['Video Quality'],
            'Secondary Camera': row['Secondary Camera'],
            Alert: row.Alert,
            Loudspeaker: row.Loudspeaker,
            countInStock: Number(row.Quantity) || 0,
            price: Number(row.Price) || 0,
        }));

        await Product.insertMany(products);
        console.log(`Inserted ${products.length} products!`);
        
        await connection.end();
        process.exit();
    } catch (error) {
        console.error('Error with import:', error.message);
        process.exit(1);
    }
};

seedProducts();
