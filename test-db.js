const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    try {
        console.log("Connecting to the database...");
        const user = await prisma.user.findFirst();
        console.log("Connection successful. Found user:", user ? user.email : "None");
    } catch (error) {
        console.error("Database connection failed:");
        console.error(error);
    } finally {
        await prisma.$disconnect();
    }
}

main();
