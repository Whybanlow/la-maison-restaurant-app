import orderRoutes from './src/routes/orderRoutes.js';
import menuRoutes from './src/routes/menuRoutes.js';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import authRoutes from './src/routes/authRoutes.js';
import adminRoutes from './src/routes/adminRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const clientPath = path.resolve(__dirname, '../client');

app.use(cors());
app.use(express.json());

app.use(express.static(clientPath));

app.use('/api/orders', orderRoutes);    
app.use('/api/menu', menuRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);

app.get('/', (req, res) => {
    res.sendFile(path.join(clientPath, 'index.html'));
});

app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        message: 'LA MAISON API is running'
    });
});

app.listen(PORT, () => {
    console.log(`LA MAISON запущен: http://localhost:${PORT}`);
    console.log(`Frontend: ${clientPath}`);
});
