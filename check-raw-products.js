const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function checkProducts() {
    try {
        const products = await prisma.product.findMany();
        console.log(`Total Products in DB regardless of status: ${products.length}`);

        if (products.length > 0) {
            console.log('Sample Product:', JSON.stringify(products[0], null, 2));
        } else {
            console.log('Database is completely empty of products.');
        }
    } catch (error) {
        console.error('Database connection error:', error);
    } finally {
        await prisma.$disconnect();
    }
}

checkProducts();
