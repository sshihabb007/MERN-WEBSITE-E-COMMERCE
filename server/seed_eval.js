const fs = require('fs');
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

        const sqlContent = fs.readFileSync('../project final.sql', 'utf-8');
        const insertMatch = sqlContent.match(/INSERT INTO `mobile feature` \([^)]+\) VALUES\r?\n([\s\S]*?);/);
        
        if (!insertMatch) {
            console.log('Could not find insert statement.');
            process.exit(1);
        }

        const valuesString = insertMatch[1];
        
        // Convert SQL tuples to JS arrays
        let jsString = valuesString
            .replace(/\),\r?\n/g, '],\n')
            .replace(/\);/g, ']')
            .replace(/\(/g, '[');
            
        jsString = '[' + jsString + ']';
        
        const rows = eval(jsString);
        const products = [];
        
        for (let columns of rows) {
            if (columns.length < 28) continue; // Incomplete row

            const p = {
                image: columns[1],
                name: columns[2],
                brand: columns[3],
                description: 'Smartphone ' + columns[2],
                Dimensions: columns[4],
                Weight: columns[5],
                'Body Build': columns[6],
                Sim: columns[7],
                Technology: columns[8],
                'Display Type': columns[9],
                'Display Size': columns[10],
                'Display Protection': columns[11],
                Multitouch: columns[12],
                OS: columns[13],
                Chipset: columns[14],
                CPU: columns[15],
                GPU: columns[16],
                'Card Slort': columns[17],
                'Internal Memory': columns[18],
                'Primary Camera': columns[19],
                'Camera Feature': columns[20],
                'Video Quality': columns[21],
                'Secondary Camera': columns[22],
                Alert: columns[23],
                Loudspeaker: columns[24],
                countInStock: Number(columns[25]) || 0,
                price: Number(columns[27]) || 0,
            };

            products.push(p);
        }

        await Product.insertMany(products);
        console.log(`Inserted ${products.length} products!`);
        process.exit();
    } catch (error) {
        console.error('Error with import:', error);
        process.exit(1);
    }
};

seedProducts();
