import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

/**
 * Retrieves a detailed ledger of all cash flow and bank settlements
 */
export const getAllPayments = async (req, res, next) => {
  try {
    const payments = await prisma.payment.findMany({
      orderBy: { paymentDate: 'desc' },
      include: {
        broker: { select: { id: true, name: true, email: true } },
        farmer: { select: { id: true, name: true, phone: true } }
      }
    });

    return res.status(200).json({
      success: true,
      message: 'Financial settlement ledgers parsed successfully.',
      data: payments
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * Commits a new financial voucher transaction entry to the ledger
 */
export const createPayment = async (req, res, next) => {
  try {
    const { farmerId, amount, type, method, referenceNo, remarks } = req.body;
    const brokerId = req.user.id;

    // Confirm existence of target destination identity records
    const farmer = await prisma.farmer.findUnique({
      where: { id: parseInt(farmerId, 10) }
    });

    if (!farmer) {
      return res.status(404).json({
        success: false,
        message: `Payment generation aborted: Farmer target reference identifier [${farmerId}] does not match existing system profiles.`
      });
    }

    const targetAmount = parseFloat(amount);

    // Commit financial instrument tracing data cleanly to storage mapping
    const newPayment = await prisma.payment.create({
      data: {
        brokerId,
        farmerId: farmer.id,
        amount: targetAmount,
        type,
        method,
        referenceNo: referenceNo ? referenceNo.trim() : null,
        remarks: remarks ? remarks.trim() : null
      },
      include: {
        farmer: { select: { name: true } }
      }
    });

    return res.status(201).json({
      success: true,
      message: `Financial voucher logged successfully. System balance updated via strategy channel ${type}.`,
      data: newPayment
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * Aggregates trading parameters to display open credit/debit balances per farmer
 */
export const getFarmerBalanceSummary = async (req, res, next) => {
  try {
    const farmerId = parseInt(req.params.farmerId, 10);

    const farmer = await prisma.farmer.findUnique({ where: { id: farmerId } });
    if (!farmer) {
      return res.status(404).json({
        success: false,
        message: `Balance calculation failed: Target profile ID [${farmerId}] doesn't exist.`
      });
    }

    // Execute synchronous relational mathematical extractions
    const [transactions, payments] = await prisma.$transaction([
      prisma.transaction.findMany({
        where: { farmerId, status: 'COMPLETED' },
        select: { totalAmount: true, type: true }
      }),
      prisma.payment.findMany({
        where: { farmerId },
        select: { amount: true, type: true }
      })
    ]);

    // Calculate total procurement costs versus physical fund adjustments
    let totalPurchasedFromFarmer = 0; // Total value of goods bought from farmer
    let totalSoldToFarmer = 0;      // Total value of goods sold directly to/via farmer

    transactions.forEach(tx => {
      if (tx.type === 'BUY') totalPurchasedFromFarmer += tx.totalAmount;
      if (tx.type === 'SELL') totalSoldToFarmer += tx.totalAmount;
    });

    let totalPaidToFarmer = 0;       // Cash paid out to farmer
    let totalReceivedFromFarmer = 0; // Cash collected from farmer

    payments.forEach(p => {
      if (p.type === 'OUTBOUND') totalPaidToFarmer += p.amount;
      if (p.type === 'INBOUND') totalReceivedFromFarmer += p.amount;
    });

    /**
     * Net Ledger Calculation:
     * Balance represents what the brokerage outstandingly owes the farmer.
     * Outstanding Balance = (Total Purchased + Total Received From Farmer) - (Total Sold + Total Paid To Farmer)
     */
    const netOutstandingBalance = (totalPurchasedFromFarmer + totalReceivedFromFarmer) - (totalSoldToFarmer + totalPaidToFarmer);

    return res.status(200).json({
      success: true,
      message: 'Farmer ledger accounting reconciliation calculations executed successfully.',
      data: {
        farmerId,
        farmerName: farmer.name,
        metrics: {
          totalPurchasedFromFarmer,
          totalSoldToFarmer,
          totalPaidToFarmer,
          totalReceivedFromFarmer,
          netOutstandingBalance
        }
      }
    });
  } catch (error) {
    return next(error);
  }
};