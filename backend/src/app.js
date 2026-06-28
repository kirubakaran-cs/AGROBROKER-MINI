import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

// Route imports
import authRoutes from './routes/auth.routes.js';
import dashboardRoutes from './routes/dashboard.routes.js';
import farmerRoutes from './routes/farmer.routes.js';
import productRoutes from './routes/product.routes.js';
import transactionRoutes from './routes/transaction.routes.js';
import paymentRoutes from './routes/payment.routes.js';

// Middleware imports
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

// 1. Production Security & Utility Middleware Components
app.use(helmet());
app.use(cors({
  origin: '*', // Adjust to specific domain strings inside your enterprise environment configuration
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2. Main API Gateway Mount Coordinates
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/farmers', farmerRoutes);
app.use('/api/products', productRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/payments', paymentRoutes);

// 3. System Invalidation Route Handlers (404 Fallback)
app.use('*', (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Resource Missing Error: The requested target path [${req.originalUrl}] does not exist on this server.`
  });
});

// 4. Global Structural Crash-Protection Overrides
app.use(errorHandler);

export default app;