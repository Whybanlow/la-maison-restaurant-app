
import express from 'express';
import prisma from '../config/prisma.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', requireAuth, async (req, res) => {
    try {
        const { items, customerNote } = req.body;

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                message: 'Корзина пуста'
            });
        }

        const quantities = new Map();

        for (const item of items) {
            const id = Number(item.id);
            const quantity = Number(item.quantity);

            if (!Number.isInteger(id) || !Number.isInteger(quantity) ||
                id <= 0 || quantity <= 0 || quantity > 99) {
                return res.status(400).json({
                    message: 'Некорректные данные заказа'
                });
            }

            quantities.set(id, (quantities.get(id) || 0) + quantity);
        }

        const ids = [...quantities.keys()];

        const dishes = await prisma.dish.findMany({
            where: {
                id: { in: ids },
                isAvailable: true
            }
        });

        if (dishes.length !== ids.length) {
            return res.status(400).json({
                message: 'Некоторые блюда недоступны'
            });
        }

        const dishMap = new Map(dishes.map(dish => [dish.id, dish]));

       const deliveryPrice = req.body.customerNote?.includes('Получение: Доставка')
       ? 1500
       : 0;

       const subtotal = dishes.reduce((sum, dish) => {
       return sum + Number(dish.price) * quantities.get(dish.id);
       }, 0);

const total = subtotal + deliveryPrice;

        const order = await prisma.order.create({
            data: {
                userId: req.user.id,
                total,
                customerNote: typeof customerNote === 'string'
                    ? customerNote.trim().slice(0, 500)
                    : null,
                items: {
                    create: dishes.map(dish => ({
                        dishId: dish.id,
                        quantity: quantities.get(dish.id),
                        unitPrice: dish.price
                    }))
                }
            },
            include: {
                items: {
                    include: {
                        dish: true
                    }
                }
            }
        });

        res.status(201).json({
            message: 'Заказ успешно оформлен',
            order
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Ошибка оформления заказа'
        });
    }
});

router.get('/my', requireAuth, async (req, res) => {
    try {
        const orders = await prisma.order.findMany({
            where: { userId: req.user.id },
            include: {
                items: {
                    include: { dish: true }
                }
            },
            orderBy: { createdAt: 'desc' }
        });

        res.json(orders);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Ошибка получения заказов'
        });
    }
});

export default router;
