const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function seedProducts() {
    try {
        // 1. Create a User first
        const user = await prisma.user.create({
            data: {
                name: "Test Admin",
                email: "admin@test.com",
                image: "",
            }
        });

        // 2. Create a Store linked to the User
        const store = await prisma.store.create({
            data: {
                userId: user.id,
                name: "Festovee Main Store",
                username: "festovee_admin",
                description: "The primary store for Festovee.",
                address: "123 Export St, Mumbai",
                email: "store@festovee.com",
                contact: "+911234567890",
                logo: "https://ik.imagekit.io/festovee/logo.png",
                isActive: true,
                status: "active"
            }
        });

        // 3. Create a Product linked to the Store
        const product = await prisma.product.create({
            data: {
                name: "Sample Export Strategy Guide",
                description: "A comprehensive guide on exporting out of India.",
                mrp: 999.00,
                price: 799.00,
                category: "Digital Goods",
                storeId: store.id,
                inStock: true,
                images: ["https://ik.imagekit.io/festovee/sample-product.jpg"],
            }
        });

        console.log('Successfully created product:', product.name);
    } catch (error) {
        console.error('Failed to create seed data:', error);
    } finally {
        await prisma.$disconnect();
    }
}

seedProducts();
