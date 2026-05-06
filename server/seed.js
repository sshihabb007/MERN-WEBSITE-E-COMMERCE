const fs = require('fs');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/ProductModel');

dotenv.config();

function parseSqlRow(row) {
    const result = [];
    let current = '';
    let inQuotes = false;
    let i = 0;
    while(i < row.length) {
        if (row[i] === "'" && (i === 0 || row[i-1] !== '\\')) {
            inQuotes = !inQuotes;
        } else if (row[i] === ',' && !inQuotes) {
            result.push(current.trim());
            current = '';
        } else {
            current += row[i];
        }
        i++;
    }
    result.push(current.trim());
    return result.map(c => c.replace(/^'|'$/g, '').trim());
}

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
        const rows = valuesString.split(/\),\r?\n|\);/);
        
        const products = [];
        
        for (let row of rows) {
            row = row.trim();
            if (!row) continue;
            
            if (row.startsWith('(')) {
                row = row.substring(1);
            }
            if (row.endsWith(')')) {
                row = row.substring(0, row.length - 1);
            }

            const columns = parseSqlRow(row);
            if (columns.length < 28) {
                console.log(`Dropped row with length ${columns.length}:`, row.substring(0, 50));
                continue; 
            }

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
