const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function revert() {
    try {
        const deletedProduct = await prisma.product.deleteMany({
            where: { name: 'Sample Export Strategy Guide' },
        });
        console.log(`Deleted ${deletedProduct.count} test products.`);

        const deletedStore = await prisma.store.deleteMany({
            where: { name: 'Festovee Main Store' },
        });
        console.log(`Deleted ${deletedStore.count} test stores.`);

        const deletedUser = await prisma.user.deleteMany({
            where: { name: 'Test Admin' },
        });
        console.log(`Deleted ${deletedUser.count} test users.`);

        console.log('Successfully reverted demo data.');
    } catch (e) {
        console.error('Error during revert:', e);
    } finally {
        await prisma.$disconnect();
    }
}

revert();
