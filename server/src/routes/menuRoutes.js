
import express from 'express';
import prisma from '../config/prisma.js';

const router = express.Router();

router.get('/dishes', async (req, res) => {
    try {
        const dishes = await prisma.dish.findMany({
            where: { isAvailable: true },
            include: { category: true },
            orderBy: { id: 'asc' }
        });

        res.json(dishes);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Ошибка загрузки меню'
        });
    }
});

export default router;
