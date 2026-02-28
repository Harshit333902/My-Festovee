const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
    const products = await prisma.product.findMany({
        include: { store: true }
    });

    console.log('Total Products:', products.length);

    const visibleProducts = products.filter(p => p.inStock && (p.store ? p.store.isActive : false));
    console.log('Visible Products:', visibleProducts.length);

    const details = products.map(p => ({
        id: p.id,
        inStock: p.inStock,
        storeId: p.storeId,
        storeIsActive: p.store ? p.store.isActive : 'No Store associated',
        name: p.name
    }));

    console.log('Products:', JSON.stringify(details, null, 2));
}

main()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
