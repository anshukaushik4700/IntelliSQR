import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import mongoose from 'mongoose';
import 'express-async-errors';
import authRoutes from './routes/auth';
import todoRoutes from './routes/todo';
import { errorHandler } from './middlewares/errorHandler';
import { logErrorToDb } from './utils/logger';


const app = express();
app.use(cors({
  origin: ['http://localhost:5173', process.env.FRONTEND_URL || ''],
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());




app.use('/api/auth', authRoutes);
app.use('/api/todos', todoRoutes);


app.use(async (err: any, req: any, res: any, next: any) => {
  try {
    await logErrorToDb(err, req);
  } catch (e) {
    console.error('Failed to log error', e);
  }
  errorHandler(err, req, res, next);
});

const start = async () => {
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI missing');
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to Mongo');
  app.listen(process.env.PORT || 4000, () => {
    console.log('Server running on port', process.env.PORT || 4000);
  });
};
start().catch(console.error);
