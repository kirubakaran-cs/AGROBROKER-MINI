import app from './app.js';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;

/**
 * Initializes and starts the HTTP network server.
 * Verifies relational database layer access prior to opening ports.
 */
async function bootstrap() {
  try {
    // 1. Verify connection to the MySQL database via Prisma
    await prisma.$connect();
    console.log('Database Connection Status: STABLE (Connected to MySQL engine)');

    // 2. Open HTTP request processing channel
    app.listen(PORT, () => {
      console.log(`=======================================================`);
      console.log(` AGROBROKER-MINI CORE PRODUCTION SERVER INITIALIZED    `);
      console.log(` Runtime Environment Mode: [${process.env.NODE_ENV || 'production'}]`);
      console.log(` Networking Port: http://localhost:${PORT}             `);
      console.log(`=======================================================`);
    });
  } catch (error) {
    console.error('CRITICAL BOOTSTRAP FAILURE: System initialization halted.');
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  }
}

// Global exception safeguards
process.on('unhandledRejection', (reason, promise) => {
  console.error('UNHANDLED REJECTION AT ATOMIC PROMISE BOUNDARY:', promise, 'REASON:', reason);
});

process.on('uncaughtException', (error) => {
  console.error('UNCAUGHT EXCEPTION IN ROOT THREAD PROCESS:', error);
  process.exit(1);
});

bootstrap();