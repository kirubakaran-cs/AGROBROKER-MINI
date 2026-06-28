import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

/**
 * Controller providing aggregated intelligence metrics for the main system interface
 */
export const getSummaryMetrics = async (req, res, next) => {
  try {
    // 1. Concurrent aggregate execution pipelines across foundational tables
    const [
      farmerCount,
      productCount,
      transactionAggregates,
      paymentAggregates,
      recentTransactions
    ] = await prisma.$transaction([
      prisma.farmer.count(),
      prisma.product.count(),
      prisma.transaction.aggregate({
        _sum: {
          totalAmount: true,
          commissionEarned: true,
          quantity: true
        }
      }),
      prisma.payment.aggregate({
        _sum: {
          amount: true
        }
      }),
      prisma.transaction.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: {
          farmer: { select: { name: true } },
          product: { select: { name: true, unit: true } }
        }
      })
    ]);

    // 2. Extrapolate individual components checking cleanly for null outputs
    const totalVolumeTraded = transactionAggregates._sum.quantity || 0;
    const grossTradeValue = transactionAggregates._sum.totalAmount || 0;
    const netCommissionProfit = transactionAggregates._sum.commissionEarned || 0;
    const fundsDisbursed = paymentAggregates._sum.amount || 0;

    // 3. Assemble dynamic timeline structures for time-series trend monitoring
    // Extracting recent 6 months performance parameters natively via relational aggregation
    const distinctTransactions = await prisma.transaction.findMany({
      take: 50,
      orderBy: { transactionDate: 'desc' },
      select: {
        totalAmount: true,
        commissionEarned: true,
        type: true,
        transactionDate: true
      }
    });

    // Bucket time-series arrays safely in-memory for chart processing engines
    const chartDataMap = {};
    distinctTransactions.forEach(tx => {
      const dateObj = new Date(tx.transactionDate);
      const monthYearKey = dateObj.toLocaleString('default', { month: 'short', year: '2-digit' });

      if (!chartDataMap[monthYearKey]) {
        chartDataMap[monthYearKey] = { month: monthYearKey, volume: 0, earnings: 0 };
      }

      chartDataMap[monthYearKey].volume += tx.totalAmount;
      chartDataMap[monthYearKey].earnings += tx.commissionEarned;
    });

    const monthlyPerformanceTrends = Object.values(chartDataMap).reverse();

    return res.status(200).json({
      success: true,
      message: 'Dashboard operational management intelligence summary generated successfully.',
      data: {
        counters: {
          totalFarmers: farmerCount,
          totalProducts: productCount,
          totalVolumeTraded,
          grossTradeValue,
          netCommissionProfit,
          fundsDisbursed
        },
        recentTransactions: recentTransactions.map(tx => ({
          id: tx.id,
          farmerName: tx.farmer?.name || 'N/A',
          productName: tx.product?.name || 'N/A',
          unit: tx.product?.unit || 'KG',
          quantity: tx.quantity,
          ratePerUnit: tx.ratePerUnit,
          totalAmount: tx.totalAmount,
          commissionEarned: tx.commissionEarned,
          type: tx.type,
          status: tx.status,
          date: tx.transactionDate
        })),
        charts: {
          monthlyPerformanceTrends
        }
      }
    });
  } catch (error) {
    return next(error);
  }
};