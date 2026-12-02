
import express from 'express';
import { register, login } from '../controllers/authController.js';
import { requireAuth } from '../middleware/authMiddleware.js';
import prisma from '../config/prisma.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);

router.get('/me', requireAuth, async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.user.id },
            select: {
                id: true,
                name: true,
                email: true,
                role: true
            }
        });

        if (!user) {
            return res.status(404).json({
                message: 'Пользователь не найден'
            });
        }

        res.json({ user });
    } catch (error) {
        res.status(500).json({
            message: 'Ошибка получения профиля'
        });
    }
});

export default router;