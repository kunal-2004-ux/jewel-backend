/**
 * Inventory availability tracking
 * Tracks stock levels for each product + customization combination
 */
export const inventory = [
    // Eternal Elegance Diamond Ring (prod_001)
    {
        id: 'inv_001',
        productId: 'prod_001',
        metalId: 'metal_003', // 18K Yellow Gold
        diamondId: 'diamond_003', // 0.50ct VVS1 D
        sizeId: 'size_007', // US 6
        quantity: 3,
        estimatedWeight: 3.5, // grams
        leadTimeDays: 0, // In stock
        location: 'Mumbai Showroom'
    },
    {
        id: 'inv_002',
        productId: 'prod_001',
        metalId: 'metal_005', // 18K White Gold
        diamondId: 'diamond_004', // 0.50ct VS1 F
        sizeId: 'size_007', // US 6
        quantity: 5,
        estimatedWeight: 3.5,
        leadTimeDays: 0,
        location: 'Delhi Showroom'
    },
    {
        id: 'inv_003',
        productId: 'prod_001',
        metalId: 'metal_007', // 18K Rose Gold
        diamondId: 'diamond_009', // 1.00ct VS1 F
        sizeId: 'size_008', // US 6.5
        quantity: 2,
        estimatedWeight: 3.8,
        leadTimeDays: 0,
        location: 'Mumbai Showroom'
    },
    {
        id: 'inv_004',
        productId: 'prod_001',
        metalId: 'metal_009', // Platinum 950
        diamondId: 'diamond_008', // 1.00ct VVS1 D
        sizeId: 'size_009', // US 7
        quantity: 1,
        estimatedWeight: 4.2,
        leadTimeDays: 0,
        location: 'Bangalore Showroom'
    },

    // Royal Heritage Gold Necklace (prod_002)
    {
        id: 'inv_005',
        productId: 'prod_002',
        metalId: 'metal_002', // 22K Yellow Gold
        diamondId: null, // No diamond
        sizeId: null, // No size for necklace
        quantity: 2,
        estimatedWeight: 45.0,
        leadTimeDays: 0,
        location: 'Mumbai Showroom'
    },
    {
        id: 'inv_006',
        productId: 'prod_002',
        metalId: 'metal_002', // 22K Yellow Gold
        diamondId: 'diamond_012', // 1.50ct VS1 G (with diamonds)
        sizeId: null,
        quantity: 1,
        estimatedWeight: 48.0,
        leadTimeDays: 0,
        location: 'Delhi Showroom'
    },

    // Classic Diamond Studs (prod_003)
    {
        id: 'inv_007',
        productId: 'prod_003',
        metalId: 'metal_003', // 18K Yellow Gold
        diamondId: 'diamond_002', // 0.25ct VS1 E (per earring)
        sizeId: null,
        quantity: 8,
        estimatedWeight: 1.2,
        leadTimeDays: 0,
        location: 'Mumbai Showroom'
    },
    {
        id: 'inv_008',
        productId: 'prod_003',
        metalId: 'metal_005', // 18K White Gold
        diamondId: 'diamond_004', // 0.50ct VS1 F (per earring)
        sizeId: null,
        quantity: 4,
        estimatedWeight: 1.5,
        leadTimeDays: 0,
        location: 'Delhi Showroom'
    },
    {
        id: 'inv_009',
        productId: 'prod_003',
        metalId: 'metal_009', // Platinum 950
        diamondId: 'diamond_003', // 0.50ct VVS1 D (per earring)
        sizeId: null,
        quantity: 2,
        estimatedWeight: 1.8,
        leadTimeDays: 0,
        location: 'Bangalore Showroom'
    },

    // Infinity Love Band (prod_004)
    {
        id: 'inv_010',
        productId: 'prod_004',
        metalId: 'metal_003', // 18K Yellow Gold
        diamondId: null,
        sizeId: 'size_011', // US 8
        quantity: 6,
        estimatedWeight: 4.5,
        leadTimeDays: 0,
        location: 'Mumbai Showroom'
    },
    {
        id: 'inv_011',
        productId: 'prod_004',
        metalId: 'metal_005', // 18K White Gold
        diamondId: null,
        sizeId: 'size_013', // US 9
        quantity: 4,
        estimatedWeight: 4.5,
        leadTimeDays: 0,
        location: 'Delhi Showroom'
    },
    {
        id: 'inv_012',
        productId: 'prod_004',
        metalId: 'metal_009', // Platinum 950
        diamondId: null,
        sizeId: 'size_011', // US 8
        quantity: 3,
        estimatedWeight: 5.2,
        leadTimeDays: 0,
        location: 'Bangalore Showroom'
    },

    // Radiant Halo Engagement Ring (prod_005)
    {
        id: 'inv_013',
        productId: 'prod_005',
        metalId: 'metal_005', // 18K White Gold
        diamondId: 'diamond_009', // 1.00ct VS1 F (center stone)
        sizeId: 'size_007', // US 6
        quantity: 2,
        estimatedWeight: 4.8,
        leadTimeDays: 0,
        location: 'Mumbai Showroom'
    },
    {
        id: 'inv_014',
        productId: 'prod_005',
        metalId: 'metal_009', // Platinum 950
        diamondId: 'diamond_014', // 2.00ct VS2 F
        sizeId: 'size_008', // US 6.5
        quantity: 1,
        estimatedWeight: 5.5,
        leadTimeDays: 0,
        location: 'Delhi Showroom'
    },

    // Pearl Drop Earrings (prod_006)
    {
        id: 'inv_015',
        productId: 'prod_006',
        metalId: 'metal_003', // 18K Yellow Gold
        diamondId: 'diamond_002', // 0.25ct VS1 E (accent diamonds)
        sizeId: null,
        quantity: 5,
        estimatedWeight: 3.2,
        leadTimeDays: 0,
        location: 'Mumbai Showroom'
    },
    {
        id: 'inv_016',
        productId: 'prod_006',
        metalId: 'metal_005', // 18K White Gold
        diamondId: 'diamond_001', // 0.25ct VVS1 D
        sizeId: null,
        quantity: 3,
        estimatedWeight: 3.2,
        leadTimeDays: 0,
        location: 'Bangalore Showroom'
    }
];

/**
 * Check availability for specific customization
 */
export const checkAvailability = (productId, metalId, diamondId = null, sizeId = null) => {
    return inventory.filter(item => {
        return item.productId === productId &&
            item.metalId === metalId &&
            (diamondId === null || item.diamondId === diamondId) &&
            (sizeId === null || item.sizeId === sizeId) &&
            item.quantity > 0;
    });
};

/**
 * Get inventory by product ID
 */
export const getInventoryByProduct = (productId) => {
    return inventory.filter(item => item.productId === productId);
};

/**
 * Get inventory item by ID
 */
export const getInventoryById = (inventoryId) => {
    return inventory.find(item => item.id === inventoryId);
};

/**
 * Check if exact configuration is in stock
 */
export const isInStock = (productId, metalId, diamondId = null, sizeId = null) => {
    const available = checkAvailability(productId, metalId, diamondId, sizeId);
    return available.length > 0 && available[0].quantity > 0;
};

/**
 * Get total quantity for a configuration
 */
export const getTotalQuantity = (productId, metalId, diamondId = null, sizeId = null) => {
    const available = checkAvailability(productId, metalId, diamondId, sizeId);
    return available.reduce((total, item) => total + item.quantity, 0);
};

/**
 * Get lead time for custom order (if not in stock)
 */
export const getLeadTime = (productId, metalId, diamondId = null, sizeId = null) => {
    const available = checkAvailability(productId, metalId, diamondId, sizeId);

    if (available.length > 0 && available[0].quantity > 0) {
        return available[0].leadTimeDays;
    }

    // Default lead times for custom orders
    return 14; // 14 days for custom orders
};

/**
 * Showroom locations
 */
export const showrooms = [
    {
        id: 'showroom_001',
        name: 'Mumbai Showroom',
        address: 'Zaveri Bazaar, Mumbai, Maharashtra 400002',
        phone: '+91 22 2342 5678',
        email: 'mumbai@bytive.com'
    },
    {
        id: 'showroom_002',
        name: 'Delhi Showroom',
        address: 'Chandni Chowk, New Delhi, Delhi 110006',
        phone: '+91 11 2345 6789',
        email: 'delhi@bytive.com'
    },
    {
        id: 'showroom_003',
        name: 'Bangalore Showroom',
        address: 'MG Road, Bangalore, Karnataka 560001',
        phone: '+91 80 2345 6789',
        email: 'bangalore@bytive.com'
    }
];
