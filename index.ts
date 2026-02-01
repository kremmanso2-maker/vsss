
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { json } from 'body-parser';
import authRoutes from './routes/auth';
import companyRoutes from './routes/company';
import branchRoutes from './routes/branch';
import carRoutes from './routes/car';
import bookingRoutes from './routes/booking';
import paymentRoutes from './routes/payment';
import aiRoutes from './routes/ai';

dotenv.config();

const app = express();
app.use(cors());
app.use(json());


app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', message: 'Car Rental SaaS API running.' });
});

app.use('/api/auth', authRoutes);
app.use('/api/companies', companyRoutes);
app.use('/api/branches', branchRoutes);
app.use('/api/cars', carRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/ai', aiRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
cd apps/backend
npm install
npm run dev