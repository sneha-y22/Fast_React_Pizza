// backend/index.js
import express from 'express';
import cors from 'cors';
import paymentRoutes from './routes/payment.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', paymentRoutes); // prefixed with /api

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
