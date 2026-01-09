import {
    getProductById,
    getMetalTypeById,
    getDiamondById,
    getRingSizeById,
    inventory
} from '../data/index.js';

/**
 * Check inventory availability for a product customization
 * 
 * @param {Object} input - Inventory check input parameters
 * @param {string} input.productId - Product ID (required)
 * @param {string} input.metalId - Metal type ID (required)
 * @param {string} [input.diamondId] - Diamond option ID (optional)
 * @param {string} [input.ringSizeId] - Ring size ID (optional)
 * 
 * @returns {Object} Availability information
 * @throws {Error} If validation fails or IDs are invalid
 */
export function checkInventory(input) {
    if (!input || typeof input !== 'object') {
        throw new Error('Input must be a valid object');
    }

    const { productId, metalId, diamondId = null, ringSizeId = null } = input;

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

    if (diamondId) {
        const diamond = getDiamondById(diamondId);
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
        return {
            available: false,
            quantity: 0,
            deliveryBy: null,
            message: 'This combination is not currently available'
        };
    }

    if (inventoryItem.quantity <= 0) {
        return {
            available: false,
            quantity: 0,
            deliveryBy: null,
            message: 'Out of stock'
        };
    }

    const deliveryDate = calculateDeliveryDate(inventoryItem.leadTimeDays);

    return {
        available: true,
        quantity: inventoryItem.quantity,
        deliveryBy: deliveryDate,
        location: inventoryItem.location,
        leadTimeDays: inventoryItem.leadTimeDays
    };
}

function findInventoryItem(productId, metalId, diamondId, ringSizeId) {
    return inventory.find(item => {
        const productMatch = item.productId === productId;
        const metalMatch = item.metalId === metalId;
        const diamondMatch = diamondId
            ? item.diamondId === diamondId
            : item.diamondId === null || item.diamondId === diamondId;
        const sizeMatch = ringSizeId
            ? item.sizeId === ringSizeId
            : item.sizeId === null || item.sizeId === ringSizeId;

        return productMatch && metalMatch && diamondMatch && sizeMatch;
    });
}

function calculateDeliveryDate(leadTimeDays) {
    const today = new Date();
    const deliveryDate = new Date(today);
    deliveryDate.setDate(deliveryDate.getDate() + leadTimeDays);

    if (leadTimeDays === 0) {
        deliveryDate.setDate(deliveryDate.getDate() + 2);
    }

    return deliveryDate.toISOString().split('T')[0];
}

export function getAvailableInventoryForProduct(productId) {
    if (!productId) {
        throw new Error('productId is required');
    }

    const product = getProductById(productId);
    if (!product) {
        throw new Error(`Product with id '${productId}' not found`);
    }

    return inventory.filter(item =>
        item.productId === productId && item.quantity > 0
    );
}

export function isLowStock(input) {
    const result = checkInventory(input);
    return result.available && result.quantity <= 2;
}

export function validateInventoryInput(input) {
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

    return {
        valid: errors.length === 0,
        errors
    };
}
