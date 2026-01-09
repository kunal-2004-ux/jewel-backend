import {
    getProductById,
    getMetalTypeById,
    getDiamondById,
    getRingSizeById,
    inventory
} from '../data/index.js';

const TAX_RATE = 0.03;
const EXCHANGE_DISCOUNT_RATE = 0.05;

/**
 * Calculate detailed pricing for a customized jewellery product
 * 
 * @param {Object} input - Pricing input parameters
 * @param {string} input.productId - Product ID (required)
 * @param {string} input.metalId - Metal type ID (required)
 * @param {string} [input.diamondId] - Diamond option ID (optional)
 * @param {string} [input.ringSizeId] - Ring size ID (optional)
 * @param {boolean} [input.exchange=false] - Whether exchange discount applies
 * 
 * @returns {Object} Detailed price breakdown
 * @throws {Error} If validation fails or data not found
 */
export function calculatePrice(input) {
    if (!input || typeof input !== 'object') {
        throw new Error('Input must be a valid object');
    }

    const { productId, metalId, diamondId = null, ringSizeId = null, exchange = false } = input;

    if (!productId) {
        throw new Error('productId is required');
    }

    if (!metalId) {
        throw new Error('metalId is required');
    }

    const product = getProductById(productId);
    if (!product) {
        throw new Error(`Product with id '${productId}' not found`);
    }

    const metal = getMetalTypeById(metalId);
    if (!metal) {
        throw new Error(`Metal type with id '${metalId}' not found`);
    }

    let diamond = null;
    if (diamondId) {
        diamond = getDiamondById(diamondId);
        if (!diamond) {
            throw new Error(`Diamond option with id '${diamondId}' not found`);
        }
    }

    if (ringSizeId) {
        const ringSize = getRingSizeById(ringSizeId);
        if (!ringSize) {
            throw new Error(`Ring size with id '${ringSizeId}' not found`);
        }
    }

    const inventoryItem = findInventoryItem(productId, metalId, diamondId, ringSizeId);
    if (!inventoryItem) {
        throw new Error(
            `No inventory found for the selected combination: ` +
            `product=${productId}, metal=${metalId}, diamond=${diamondId || 'none'}, size=${ringSizeId || 'none'}`
        );
    }

    const metalCost = calculateMetalCost(metal, inventoryItem.estimatedWeight);
    const diamondCost = calculateDiamondCost(diamond);
    const makingCharge = product.baseMakingCharge;
    const subtotal = metalCost + diamondCost + makingCharge;
    const tax = calculateTax(subtotal);
    const discount = exchange ? calculateExchangeDiscount(subtotal) : 0;
    const finalPrice = subtotal + tax - discount;

    return {
        metalCost: roundToTwoDecimals(metalCost),
        diamondCost: roundToTwoDecimals(diamondCost),
        makingCharge: roundToTwoDecimals(makingCharge),
        subtotal: roundToTwoDecimals(subtotal),
        tax: roundToTwoDecimals(tax),
        discount: roundToTwoDecimals(discount),
        finalPrice: roundToTwoDecimals(finalPrice),
        breakdown: {
            metal: {
                name: metal.name,
                purity: metal.purity,
                weight: inventoryItem.estimatedWeight,
                pricePerGram: metal.pricePerGram
            },
            diamond: diamond ? {
                carat: diamond.carat,
                clarity: diamond.clarity,
                color: diamond.color,
                pricePerCarat: diamond.pricePerCarat
            } : null,
            taxRate: TAX_RATE,
            exchangeApplied: exchange,
            exchangeRate: exchange ? EXCHANGE_DISCOUNT_RATE : 0
        }
    };
}

function findInventoryItem(productId, metalId, diamondId, ringSizeId) {
    return inventory.find(item => {
        const productMatch = item.productId === productId;
        const metalMatch = item.metalId === metalId;
        const diamondMatch = diamondId ? item.diamondId === diamondId : true;
        const sizeMatch = ringSizeId ? item.sizeId === ringSizeId : true;

        return productMatch && metalMatch && diamondMatch && sizeMatch;
    });
}

function calculateMetalCost(metal, weight) {
    if (!weight || weight <= 0) {
        throw new Error('Invalid weight for metal cost calculation');
    }
    return metal.pricePerGram * weight;
}

function calculateDiamondCost(diamond) {
    if (!diamond) {
        return 0;
    }
    return diamond.pricePerCarat * diamond.carat;
}

function calculateTax(subtotal) {
    return subtotal * TAX_RATE;
}

function calculateExchangeDiscount(subtotal) {
    return subtotal * EXCHANGE_DISCOUNT_RATE;
}

function roundToTwoDecimals(value) {
    return Math.round(value * 100) / 100;
}

/**
 * Validate pricing input (can be used by API layer)
 * 
 * @param {Object} input - Input to validate
 * @returns {Object} Validation result { valid: boolean, errors: string[] }
 */
export function validatePricingInput(input) {
    const errors = [];

    if (!input || typeof input !== 'object') {
        errors.push('Input must be a valid object');
        return { valid: false, errors };
    }

    if (!input.productId) {
        errors.push('productId is required');
    }

    if (!input.metalId) {
        errors.push('metalId is required');
    }

    if (input.exchange !== undefined && typeof input.exchange !== 'boolean') {
        errors.push('exchange must be a boolean');
    }

    return {
        valid: errors.length === 0,
        errors
    };
}
