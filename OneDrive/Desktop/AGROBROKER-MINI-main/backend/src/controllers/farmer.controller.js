import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

/**
 * Retrieves a paginated list of farmers with support for search filters
 */
export const getAllFarmers = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const search = req.query.search ? String(req.query.search).trim() : '';
    const skip = (page - 1) * limit;

    // Build dynamic search condition array across target metadata attributes
    const whereCondition = search
      ? {
          OR: [
            { name: { contains: search } },
            { phone: { contains: search } },
            { village: { contains: search } },
            { district: { contains: search } },
            { state: { contains: search } }
          ]
        }
      : {};

    // Parallel processing execution context for total count and target slice extraction
    const [totalRecords, farmers] = await prisma.$transaction([
      prisma.farmer.count({ where: whereCondition }),
      prisma.farmer.findMany({
        where: whereCondition,
        skip,
        take: limit,
        orderBy: { name: 'asc' }
      })
    ]);

    return res.status(200).json({
      success: true,
      message: 'Farmer registry list retrieved successfully.',
      pagination: {
        totalRecords,
        currentPage: page,
        totalPages: Math.ceil(totalRecords / limit),
        limit
      },
      data: farmers
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * Retrieves a specific farmer record by their ID
 */
export const getFarmerById = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);

    const farmer = await prisma.farmer.findUnique({
      where: { id },
      include: {
        _count: {
          select: { transactions: true, payments: true }
        }
      }
    });

    if (!farmer) {
      return res.status(404).json({
        success: false,
        message: `Farmer record execution failed: Profile reference ID [${id}] was not found.`
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Farmer profile isolated successfully.',
      data: farmer
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * Creates a new farmer record in the database
 */
export const createFarmer = async (req, res, next) => {
  try {
    const { name, phone, address, village, district, state } = req.body;

    // Enforce isolation boundary check to block duplicate mobile numbers
    const duplicateCheck = await prisma.farmer.findUnique({
      where: { phone }
    });

    if (duplicateCheck) {
      return res.status(400).json({
        success: false,
        message: `Unique key constraint violation: Phone contact number [${phone}] is already registered to another farmer profile.`
      });
    }

    const newFarmer = await prisma.farmer.create({
      data: { name, phone, address, village, district, state }
    });

    return res.status(201).json({
      success: true,
      message: 'Farmer record successfully instantiated inside registry.',
      data: newFarmer
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * Updates an existing farmer record
 */
export const updateFarmer = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const { name, phone, address, village, district, state } = req.body;

    // Ensure the targeted model record exists before executing the update transaction
    const existCheck = await prisma.farmer.findUnique({ where: { id } });
    if (!existCheck) {
      return res.status(404).json({
        success: false,
        message: `Update execution aborted: Target farmer profile ID [${id}] does not exist.`
      });
    }

    // Verify cross-resource collision rules for telephone contact info changes
    if (phone && phone !== existCheck.phone) {
      const collisionCheck = await prisma.farmer.findUnique({ where: { phone } });
      if (collisionCheck) {
        return res.status(400).json({
          success: false,
          message: `Update execution aborted: Phone entry [${phone}] conflicts with another active profile.`
        });
      }
    }

    const updatedFarmer = await prisma.farmer.update({
      where: { id },
      data: { name, phone, address, village, district, state }
    });

    return res.status(200).json({
      success: true,
      message: 'Farmer registry tracking metrics modified successfully.',
      data: updatedFarmer
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * Deletes a farmer record from the system
 */
export const deleteFarmer = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);

    const existCheck = await prisma.farmer.findUnique({ where: { id } });
    if (!existCheck) {
      return res.status(404).json({
        success: false,
        message: `Destruction phase skipped: Target profile ID [${id}] does not exist.`
      });
    }

    // Rely on cascade deletions defined directly in the relational schema
    await prisma.farmer.delete({
      where: { id }
    });

    return res.status(200).json({
      success: true,
      message: 'Farmer infrastructure profile and all related telemetry successfully purged from system storage layers.'
    });
  } catch (error) {
    return next(error);
  }
};