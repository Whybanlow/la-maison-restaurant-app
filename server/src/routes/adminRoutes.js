import express from 'express';
import prisma from '../config/prisma.js';
import { requireAuth, requireRole } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(requireAuth, requireRole('ADMIN'));
// Получение категорий
router.get('/categories', async (req, res) => {
    try {
        const categories = await prisma.category.findMany();
        res.json(categories);
    } catch (error) {
        res.status(500).json({ message: 'Ошибка получения категорий' });
    }
});

// Создание категории
router.post('/categories', async (req, res) => {
    try {
        const { name } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                message: 'Введите название категории'
            });
        }

        const category = await prisma.category.create({
            data: { name: name.trim() }
        });

        res.status(201).json(category);
    } catch (error) {
        res.status(409).json({
            message: 'Такая категория уже существует'
        });
    }
});

// Получение всех блюд
router.get('/dishes', async (req, res) => {
    try {
        const dishes = await prisma.dish.findMany({
            include: {
                category: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        res.json(dishes);
    } catch (error) {
        res.status(500).json({ message: 'Ошибка получения блюд' });
    }
});

// Добавление блюда
router.post('/dishes', async (req, res) => {
    try {
        const { name, description, price, image, categoryId } = req.body;

        if (!name || !description || price === undefined || !categoryId) {
            return res.status(400).json({ message: 'Заполните обязательные поля' });
        }

        const dish = await prisma.dish.create({
            data: {
                name,
                description,
                price,
                image,
                categoryId: Number(categoryId)
            },
            include: {
                category: true
            }
        });

        res.status(201).json(dish);
    } catch (error) {
        res.status(400).json({ message: 'Не удалось добавить блюдо' });
    }
});

// Изменение блюда
router.put('/dishes/:id', async (req, res) => {
    try {
        const { name, description, price, image, categoryId, isAvailable } = req.body;

        const dish = await prisma.dish.update({
            where: { id: Number(req.params.id) },
            data: {
                name,
                description,
                price,
                image,
                categoryId: categoryId ? Number(categoryId) : undefined,
                isAvailable
            },
            include: {
                category: true
            }
        });

        res.json(dish);
    } catch (error) {
        res.status(404).json({ message: 'Блюдо не найдено' });
    }
});

// Удаление блюда
router.delete('/dishes/:id', async (req, res) => {
    try {
        await prisma.dish.delete({
            where: { id: Number(req.params.id) }
        });

        res.json({ message: 'Блюдо удалено' });
    } catch (error) {
        res.status(404).json({ message: 'Блюдо не найдено' });
    }
});

// Получение всех заказов
router.get('/orders', async (req, res) => {
    try {
        const orders = await prisma.order.findMany({
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true
                    }
                },
                items: {
                    include: {
                        dish: true
                    }
                }
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Ошибка получения заказов' });
    }
});

// Изменение статуса заказа
router.patch('/orders/:id/status', async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatuses = [
            'PENDING',
            'CONFIRMED',
            'PREPARING',
            'READY',
            'COMPLETED',
            'CANCELLED'
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({ message: 'Некорректный статус заказа' });
        }

        const order = await prisma.order.update({
            where: { id: Number(req.params.id) },
            data: { status }
        });

        res.json(order);
    } catch (error) {
        res.status(404).json({ message: 'Заказ не найден' });
    }
});

export default router;