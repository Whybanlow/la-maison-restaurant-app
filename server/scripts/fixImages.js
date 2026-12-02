
import 'dotenv/config';
import prisma from '../src/config/prisma.js';

const fixes = {
    'Foie Gras': 'https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?w=800',
    'Cheesecake': 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800',
    'Fresh Lemonade': 'https://images.unsplash.com/photo-1513558161293-cdaf765edfd7?w=800',
    'Berry Cocktail': 'https://images.unsplash.com/photo-1536935338788846-4c9a6b7f2d0?w=800',
    'Strawberry Lemonade': 'https://images.unsplash.com/photo-1513558161293-cdaf765edfd7?w=800',
    'Mojito Zero': 'https://images.unsplash.com/photo-1513558161293-cdaf765edfd7?w=800',
    'Aperol Spritz': 'https://images.unsplash.com/photo-1513558161293-cdaf765edfd7?w=800',
    'Gin Tonic': 'https://images.unsplash.com/photo-1513558161293-cdaf765edfd7?w=800'
};

async function main() {
    for (const [name, image] of Object.entries(fixes)) {
        await prisma.dish.updateMany({
            where: { name },
            data: { image }
        });
    }

    console.log('Ссылки на фотографии обновлены!');
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
