/**
 * Central export file for all data models
 * Import all data and helper functions from this file
 */

// Products
export {
    products,
    getProductById,
    getProductsByCategory,
    getFeaturedProducts
} from './products.js';

// Metal Types
export {
    metalTypes,
    getMetalTypesByType,
    getPopularMetalTypes,
    getMetalTypeById,
    calculateMetalCost
} from './metalTypes.js';

// Diamond Options
export {
    diamondOptions,
    clarityGrades,
    colorGrades,
    cutGrades,
    getDiamondsByCarat,
    getPopularDiamonds,
    getDiamondById,
    calculateDiamondCost,
    getAvailableCarats
} from './diamondOptions.js';

// Ring Sizes
export {
    ringSizes,
    getRingSizeByUS,
    getRingSizeByUK,
    getRingSizeByEU,
    getPopularRingSizes,
    getRingSizeById,
    sizeGuide
} from './ringSizes.js';

// Inventory
export {
    inventory,
    checkAvailability,
    getInventoryByProduct,
    getInventoryById,
    isInStock,
    getTotalQuantity,
    getLeadTime,
    showrooms
} from './inventory.js';

/**
 * Calculate total price for a customized product
 */
export const calculateTotalPrice = (productId, metalId, diamondId = null, sizeId = null) => {
    const { getProductById } = await import('./products.js');
    const { calculateMetalCost, getMetalTypeById } = await import('./metalTypes.js');
    const { calculateDiamondCost } = await import('./diamondOptions.js');
    const { getInventoryByProduct } = await import('./inventory.js');

    const product = getProductById(productId);
    if (!product) return null;

    // Get estimated weight from inventory
    const inventoryItems = getInventoryByProduct(productId);
    const inventoryItem = inventoryItems.find(item =>
        item.metalId === metalId &&
        (diamondId === null || item.diamondId === diamondId)
    );

    const estimatedWeight = inventoryItem?.estimatedWeight || 5.0; // Default 5g if not found

    // Calculate costs
    const metalCost = calculateMetalCost(metalId, estimatedWeight);
    const diamondCost = diamondId ? calculateDiamondCost(diamondId) : 0;
    const makingCharge = product.baseMakingCharge;

    // GST calculation (3% on gold/platinum)
    const gst = (metalCost + diamondCost + makingCharge) * 0.03;

    const subtotal = metalCost + diamondCost + makingCharge;
    const total = subtotal + gst;

    return {
        productName: product.name,
        breakdown: {
            metalCost,
            diamondCost,
            makingCharge,
            subtotal,
            gst,
            total
        },
        weight: estimatedWeight,
        currency: 'INR'
    };
};
