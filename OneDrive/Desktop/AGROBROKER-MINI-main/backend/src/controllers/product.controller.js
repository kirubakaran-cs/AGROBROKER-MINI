import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

/**
 * Retrieves a comprehensive inventory list of available commodities
 */
export const getAllProducts = async (req, res, next) => {
  try {
    const products = await prisma.product.findMany({
      orderBy: { name: 'asc' }
    });

    return res.status(200).json({
      success: true,
      message: 'Product stock registry data matrices parsed successfully.',
      data: products
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * Isolates a single product mapping by identifier
 */
export const getProductById = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);

    const product = await prisma.product.findUnique({
      where: { id }
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: `Product identification mismatch: Inventory tracker entry ID [${id}] was not found.`
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Product metrics retrieved successfully.',
      data: product
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * Extends the global matrix of trackable commodities
 */
export const createProduct = async (req, res, next) => {
  try {
    const { name, category, stock, unit, basePrice } = req.body;

    const normalizedName = name.trim();
    const existCheck = await prisma.product.findUnique({
      where: { name: normalizedName }
    });

    if (existCheck) {
      return res.status(400).json({
        success: false,
        message: `Inventory creation error: A commodity defined as '${normalizedName}' already exists within the current operational matrix.`
      });
    }

    const newProduct = await prisma.product.create({
      data: {
        name: normalizedName,
        category,
        stock: parseFloat(stock) || 0,
        unit: unit.toUpperCase(),
        basePrice: parseFloat(basePrice) || 0
      }
    });

    return res.status(201).json({
      success: true,
      message: 'New tradeable commodity matrix instantiated successfully.',
      data: newProduct
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * Updates pricing and metadata configurations for an active asset
 */
export const updateProduct = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const { name, category, stock, unit, basePrice } = req.body;

    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) {
      return res.status(404).json({
        success: false,
        message: `Product amendment processing failed: Commodity tracking ID [${id}] is invalid.`
      });
    }

    if (name) {
      const normalizedName = name.trim();
      if (normalizedName !== product.name) {
        const structuralNameCollision = await prisma.product.findUnique({
          where: { name: normalizedName }
        });
        if (structuralNameCollision) {
          return res.status(400).json({
            success: false,
            message: `Product amendment processing failed: Name identifier '${normalizedName}' belongs to an alternate asset.`
          });
        }
      }
    }

    const updatedProduct = await prisma.product.update({
      where: { id },
      data: {
        name: name ? name.trim() : undefined,
        category: category || undefined,
        stock: stock !== undefined ? parseFloat(stock) : undefined,
        unit: unit ? unit.toUpperCase() : undefined,
        basePrice: basePrice !== undefined ? parseFloat(basePrice) : undefined
      }
    });

    return res.status(200).json({
      success: true,
      message: 'Product stock ledger metadata reassigned successfully.',
      data: updatedProduct
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * Removes an entry from the asset track lists
 */
export const deleteProduct = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);

    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) {
      return res.status(404).json({
        success: false,
        message: `Purge step cancelled: Commodity identification vector ID [${id}] does not exist.`
      });
    }

    // Checking dependency links prior to physical destruction to preserve data lineage integrity
    const dynamicDependencies = await prisma.transaction.count({
      where: { productId: id }
    });

    if (dynamicDependencies > 0) {
      return res.status(400).json({
        success: false,
        message: `Safety Block: Direct execution denied. This product matrix is bound to ${dynamicDependencies} historical market transactions.`
      });
    }

    await prisma.product.delete({ where: { id } });

    return res.status(200).json({
      success: true,
      message: 'Commodity asset profile successfully extracted and deleted from storage matrices.'
    });
  } catch (error) {
    return next(error);
  }
};