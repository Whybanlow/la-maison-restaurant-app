import 'dotenv/config';
import prisma from '../src/config/prisma.js';

const email = process.argv[2];

if (!email) {
    console.log('Укажи email пользователя');
    process.exit(1);
}

try {
    const user = await prisma.user.update({
        where: { email: email.toLowerCase() },
        data: { role: 'ADMIN' },
        select: {
            id: true,
            name: true,
            email: true,
            role: true
        }
    });

    console.log('Права администратора назначены:');
    console.log(user);
} catch (error) {
    console.error('Ошибка:', error.message);
} finally {
    await prisma.$disconnect();
}