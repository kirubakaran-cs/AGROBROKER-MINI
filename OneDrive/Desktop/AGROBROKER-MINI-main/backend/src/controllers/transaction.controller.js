import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

/**
 * Retrieves a list of historical trade transactions
 */
export const getAllTransactions = async (req, res, next) => {
  try {
    const transactions = await prisma.transaction.findMany({
      orderBy: { transactionDate: 'desc' },
      include: {
        broker: { select: { id: true, name: true, email: true } },
        farmer: { select: { id: true, name: true, phone: true } },
        product: { select: { id: true, name: true, unit: true, category: true } }
      }
    });

    return res.status(200).json({
      success: true,
      message: 'Brokerage settlement transaction ledgers parsed successfully.',
      data: transactions
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * Creates and processes a new market trade transaction
 */
export const createTransaction = async (req, res, next) => {
  try {
    const { farmerId, productId, quantity, ratePerUnit, brokerageRate, type } = req.body;
    const brokerId = req.user.id; 

    // Validate existence of target entities in a single step
    const [farmer, product] = await prisma.$transaction([
      prisma.farmer.findUnique({ where: { id: parseInt(farmerId, 10) } }),
      prisma.product.findUnique({ where: { id: parseInt(productId, 10) } })
    ]);

    if (!farmer) {
      return res.status(404).json({
        success: false,
        message: `Transaction rejected: Farmer profile key [${farmerId}] is invalid.`
      });
    }

    if (!product) {
      return res.status(404).json({
        success: false,
        message: `Transaction rejected: Product profile key [${productId}] is invalid.`
      });
    }

    const qty = parseFloat(quantity);
    const rate = parseFloat(ratePerUnit);
    const bRate = parseFloat(brokerageRate);

    // Compute derived brokerage accounting values
    const totalAmount = qty * rate;
    const commissionEarned = (totalAmount * bRate) / 100;
    
    // Total cost configuration logic based on transaction flow direction
    const finalAmount = type === 'BUY' ? totalAmount - commissionEarned : totalAmount + commissionEarned;

    // Enforce security rules on physical inventory levels for market sell orders
    if (type === 'SELL' && product.stock < qty) {
      return res.status(400).json({
        success: false,
        message: `Inventory failure: Insufficient units available for sale. Current stock: ${product.stock} ${product.unit}. Requested: ${qty} ${product.unit}.`
      });
    }

    // Process transaction execution and inventory reconciliation inside a safe database transaction block
    const result = await prisma.$transaction(async (tx) => {
      const stockAdjustment = type === 'BUY' ? qty : -qty;

      // 1. Adjust inventory asset balances
      await tx.product.update({
        where: { id: product.id },
        data: { stock: { increment: stockAdjustment } }
      });

      // 2. Commit transaction metadata record to ledger
      const transactionRecord = await tx.transaction.create({
        data: {
          brokerId,
          farmerId: farmer.id,
          productId: product.id,
          quantity: qty,
          ratePerUnit: rate,
          totalAmount,
          brokerageRate: bRate,
          commissionEarned,
          finalAmount,
          type,
          status: 'COMPLETED'
        },
        include: {
          farmer: { select: { name: true } },
          product: { select: { name: true, unit: true } }
        }
      });

      return transactionRecord;
    });

    return res.status(201).json({
      success: true,
      message: `Market operational ${type} transaction executed and logged successfully. Stock metrics adjusted.`,
      data: result
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * Revokes a trade transaction and updates inventory logs
 */
export const cancelTransaction = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);

    const transaction = await prisma.transaction.findUnique({
      where: { id },
      include: { product: true }
    });

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: `Cancellation skipped: Target transaction record ID [${id}] does not exist.`
      });
    }

    if (transaction.status === 'CANCELLED') {
      return res.status(400).json({
        success: false,
        message: 'State preservation block: Target transaction is already flagged as CANCELLED.'
      });
    }

    // Revert inventory balances upon cancellation
    await prisma.$transaction(async (tx) => {
      // Reversal calculation path mapping
      const stockReversalAmount = transaction.type === 'BUY' ? -transaction.quantity : transaction.quantity;

      // Verify asset safety rules to prevent negative stock levels on reversal
      if (transaction.type === 'BUY' && (transaction.product.stock + stockReversalAmount) < 0) {
        throw new Error(`Inventory reversal violation: Cancelling this purchase leaves product stock level below zero.`);
      }

      await tx.product.update({
        where: { id: transaction.productId },
        data: { stock: { increment: stockReversalAmount } }
      });

      await tx.transaction.update({
        where: { id },
        data: { status: 'CANCELLED' }
      });
    });

    return res.status(200).json({
      success: true,
      message: 'Transaction successfully revoked. Financial parameters and product inventory stocks have been restored.'
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || 'Error occurred during transaction cancellation phase.'
    });
  }
};