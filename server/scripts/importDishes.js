
import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { fileURLToPath } from 'url';
import prisma from '../src/config/prisma.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const menuPath = path.resolve(__dirname, '../../client/js/menu.js');

const source = fs.readFileSync(menuPath, 'utf8');
const match = source.match(/const dishes\s*=\s*(\[[\s\S]*?\]);/);

if (!match) {
    throw new Error('Не удалось найти массив dishes в menu.js');
}

const dishes = vm.runInNewContext(match[1]);

const categoryNames = {
    appetizers: 'Appetizers',
    salads: 'Салаты',
    soups: 'Супы',
    main: 'Main dishes',
    pasta: 'Паста',
    desserts: 'Desserts',
    bar: 'Drinks'
};

async function main() {
    const categories = {};

    for (const [key, name] of Object.entries(categoryNames)) {
        let category = await prisma.category.findUnique({
            where: { name }
        });

        if (!category) {
            category = await prisma.category.create({
                data: { name }
            });
        }

        categories[key] = category.id;
    }

    let created = 0;
    let updated = 0;

    for (const dish of dishes) {
        const categoryId = categories[dish.category];

        if (!categoryId) {
            console.log(`Пропущено: ${dish.name}`);
            continue;
        }

        const existing = await prisma.dish.findFirst({
            where: { name: dish.name }
        });

        const data = {
            name: dish.name,
            description: dish.description,
            price: dish.price,
            image: dish.image || null,
            categoryId,
            isAvailable: true
        };

        if (existing) {
            await prisma.dish.update({
                where: { id: existing.id },
                data
            });
            updated++;
        } else {
            await prisma.dish.create({ data });
            created++;
        }
    }

    console.log('Импорт завершён!');
    console.log(`Всего блюд: ${dishes.length}`);
    console.log(`Добавлено: ${created}`);
    console.log(`Обновлено: ${updated}`);
}

main()
    .catch(error => {
        console.error('Ошибка импорта:', error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
