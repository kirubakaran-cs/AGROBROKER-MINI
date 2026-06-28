import { PrismaClient } from '@prisma/client';
import bcryptjs from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seeding...');

  // 1. Clean existing data securely
  await prisma.$executeRawUnsafe(`SET FOREIGN_KEY_CHECKS = 0;`);
  await prisma.payment.deleteMany({});
  await prisma.transaction.deleteMany({});
  await prisma.product.deleteMany({});
  await prisma.farmer.deleteMany({});
  await prisma.user.deleteMany({});
  await prisma.$executeRawUnsafe(`SET FOREIGN_KEY_CHECKS = 1;`);

  console.log('Cleared existing data.');

  // 2. Seed Users
  const hashedAdminPassword = await bcryptjs.hash('Admin@123', 10);
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@agrobroker.com',
      password: hashedAdminPassword,
      name: 'Super Admin',
      role: 'ADMIN',
    },
  });

  const hashedBrokerPassword = await bcryptjs.hash('Broker@123', 10);
  const brokerUser = await prisma.user.create({
    data: {
      email: 'broker@agrobroker.com',
      password: hashedBrokerPassword,
      name: 'Ramesh Kumar',
      role: 'BROKER',
    },
  });

  console.log('Seeded Users: Admin and Broker accounts.');

  // 3. Seed Farmers
  const farmer1 = await prisma.farmer.create({
    data: {
      name: 'Suresh Patel',
      phone: '9876543210',
      address: 'Plot 45, Greenfield Farms',
      village: 'Amravati',
      district: 'Guntur',
      state: 'Andhra Pradesh',
    },
  });

  const farmer2 = await prisma.farmer.create({
    data: {
      name: 'Baldev Singh',
      phone: '9812345678',
      address: 'NH-1, Near Grain Market',
      village: 'Karnal',
      district: 'Karnal',
      state: 'Haryana',
    },
  });

  console.log('Seeded Farmers.');

  // 4. Seed Products
  const product1 = await prisma.product.create({
    data: {
      name: 'Basmati Rice Premium',
      category: 'Grains',
      stock: 5000.0,
      unit: 'KG',
      basePrice: 65.0,
    },
  });

  const product2 = await prisma.product.create({
    data: {
      name: 'Organic Wheat Sharbati',
      category: 'Grains',
      stock: 8500.0,
      unit: 'KG',
      basePrice: 28.5,
    },
  });

  const product3 = await prisma.product.create({
    data: {
      name: 'Yellow Desi Chickpeas',
      category: 'Pulses',
      stock: 2500.0,
      unit: 'KG',
      basePrice: 52.0,
    },
  });

  console.log('Seeded Products.');

  // 5. Seed Transactions
  const transaction1 = await prisma.transaction.create({
    data: {
      brokerId: brokerUser.id,
      farmerId: farmer1.id,
      productId: product1.id,
      quantity: 1000.0,
      ratePerUnit: 68.0,
      totalAmount: 68000.0,
      brokerageRate: 2.0,
      commissionEarned: 1360.0,
      finalAmount: 69360.0,
      type: 'BUY',
      status: 'COMPLETED',
    },
  });

  console.log('Seeded Initial Transactions.');

  // 6. Seed Payments
  await prisma.payment.create({
    data: {
      brokerId: brokerUser.id,
      farmerId: farmer1.id,
      amount: 40000.0,
      type: 'OUTBOUND',
      method: 'BANK_TRANSFER',
      referenceNo: 'TXN9823412351',
      remarks: 'Advance payment for Basmati Rice batch.',
    },
  });

  console.log('Seeded Initial Payments.');
  console.log('Database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error while seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });