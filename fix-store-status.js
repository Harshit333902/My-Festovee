const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    try {
        console.log("Fetching stores with status 'done'...");
        const stores = await prisma.store.findMany({
            where: { status: 'done' }
        });

        console.log(`Found ${stores.length} stores with incorrect status 'done'.`);

        for (const store of stores) {
            console.log(`Updating store: ${store.username}`);
            await prisma.store.update({
                where: { id: store.id },
                data: { status: 'approved' }
            });
            console.log("Store successfully updated to 'approved'!");
        }
    } catch (error) {
        console.error("Failed to update store status:");
        console.error(error);
    } finally {
        await prisma.$disconnect();
    }
}

main();
