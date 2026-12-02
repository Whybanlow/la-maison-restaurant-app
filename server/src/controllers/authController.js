
import prisma from '../config/prisma.js';
import argon2 from 'argon2';
import jwt from 'jsonwebtoken';

export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: 'Заполните все поля'
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: 'Пароль должен содержать минимум 8 символов'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await prisma.user.findUnique({
            where: { email: normalizedEmail }
        });

        if (existingUser) {
            return res.status(409).json({
                message: 'Пользователь уже существует'
            });
        }

        const passwordHash = await argon2.hash(password);

        const user = await prisma.user.create({
            data: {
                name: name.trim(),
                email: normalizedEmail,
                passwordHash,
                role: 'USER'
            },
            select: {
                id: true,
                name: true,
                email: true,
                role: true
            }
        });

        res.status(201).json({
            message: 'Регистрация успешна',
            user
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Ошибка регистрации'
        });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Введите email и пароль'
            });
        }

        const user = await prisma.user.findUnique({
            where: {
                email: email.trim().toLowerCase()
            }
        });

        if (!user || !(await argon2.verify(user.passwordHash, password))) {
            return res.status(401).json({
                message: 'Неверный email или пароль'
            });
        }

        const accessToken = jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.json({
            message: 'Вход выполнен',
            accessToken,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Ошибка входа'
        });
    }
};
