/**
 * Diamond options for jewellery customization
 * Prices are per carat in INR
 */
export const diamondOptions = [
    {
        id: 'diamond_001',
        carat: 0.25,
        clarity: 'VVS1',
        color: 'D',
        cut: 'Excellent',
        pricePerCarat: 85000,
        description: 'Premium quality quarter carat diamond',
        certification: 'GIA',
        popular: false
    },
    {
        id: 'diamond_002',
        carat: 0.25,
        clarity: 'VS1',
        color: 'E',
        cut: 'Very Good',
        pricePerCarat: 65000,
        description: 'High quality quarter carat diamond',
        certification: 'IGI',
        popular: true
    },
    {
        id: 'diamond_003',
        carat: 0.50,
        clarity: 'VVS1',
        color: 'D',
        cut: 'Excellent',
        pricePerCarat: 180000,
        description: 'Premium half carat diamond',
        certification: 'GIA',
        popular: true
    },
    {
        id: 'diamond_004',
        carat: 0.50,
        clarity: 'VS1',
        color: 'F',
        cut: 'Very Good',
        pricePerCarat: 135000,
        description: 'Excellent value half carat diamond',
        certification: 'IGI',
        popular: true
    },
    {
        id: 'diamond_005',
        carat: 0.50,
        clarity: 'SI1',
        color: 'G',
        cut: 'Good',
        pricePerCarat: 95000,
        description: 'Budget-friendly half carat diamond',
        certification: 'IGI',
        popular: false
    },
    {
        id: 'diamond_006',
        carat: 0.75,
        clarity: 'VVS2',
        color: 'E',
        cut: 'Excellent',
        pricePerCarat: 250000,
        description: 'Stunning three-quarter carat diamond',
        certification: 'GIA',
        popular: true
    },
    {
        id: 'diamond_007',
        carat: 0.75,
        clarity: 'VS2',
        color: 'G',
        cut: 'Very Good',
        pricePerCarat: 175000,
        description: 'Beautiful three-quarter carat diamond',
        certification: 'IGI',
        popular: false
    },
    {
        id: 'diamond_008',
        carat: 1.00,
        clarity: 'VVS1',
        color: 'D',
        cut: 'Excellent',
        pricePerCarat: 450000,
        description: 'Exceptional one carat diamond',
        certification: 'GIA',
        popular: true
    },
    {
        id: 'diamond_009',
        carat: 1.00,
        clarity: 'VS1',
        color: 'F',
        cut: 'Excellent',
        pricePerCarat: 320000,
        description: 'Premium one carat diamond',
        certification: 'GIA',
        popular: true
    },
    {
        id: 'diamond_010',
        carat: 1.00,
        clarity: 'VS2',
        color: 'H',
        cut: 'Very Good',
        pricePerCarat: 225000,
        description: 'Great value one carat diamond',
        certification: 'IGI',
        popular: false
    },
    {
        id: 'diamond_011',
        carat: 1.50,
        clarity: 'VVS2',
        color: 'E',
        cut: 'Excellent',
        pricePerCarat: 580000,
        description: 'Magnificent 1.5 carat diamond',
        certification: 'GIA',
        popular: false
    },
    {
        id: 'diamond_012',
        carat: 1.50,
        clarity: 'VS1',
        color: 'G',
        cut: 'Excellent',
        pricePerCarat: 425000,
        description: 'Impressive 1.5 carat diamond',
        certification: 'GIA',
        popular: true
    },
    {
        id: 'diamond_013',
        carat: 2.00,
        clarity: 'VVS1',
        color: 'D',
        cut: 'Excellent',
        pricePerCarat: 850000,
        description: 'Extraordinary two carat diamond',
        certification: 'GIA',
        popular: false
    },
    {
        id: 'diamond_014',
        carat: 2.00,
        clarity: 'VS2',
        color: 'F',
        cut: 'Excellent',
        pricePerCarat: 550000,
        description: 'Spectacular two carat diamond',
        certification: 'GIA',
        popular: true
    }
];

/**
 * Diamond clarity grades (best to good)
 */
export const clarityGrades = ['FL', 'IF', 'VVS1', 'VVS2', 'VS1', 'VS2', 'SI1', 'SI2'];

/**
 * Diamond color grades (colorless to near colorless)
 */
export const colorGrades = ['D', 'E', 'F', 'G', 'H', 'I', 'J'];

/**
 * Diamond cut grades
 */
export const cutGrades = ['Excellent', 'Very Good', 'Good', 'Fair'];

/**
 * Get diamonds by carat weight
 */
export const getDiamondsByCarat = (carat) => {
    return diamondOptions.filter(diamond => diamond.carat === carat);
};

/**
 * Get popular diamond options
 */
export const getPopularDiamonds = () => {
    return diamondOptions.filter(diamond => diamond.popular);
};

/**
 * Get diamond by ID
 */
export const getDiamondById = (diamondId) => {
    return diamondOptions.find(diamond => diamond.id === diamondId);
};

/**
 * Calculate total diamond cost
 */
export const calculateDiamondCost = (diamondId) => {
    const diamond = getDiamondById(diamondId);
    if (!diamond) return 0;
    return diamond.pricePerCarat * diamond.carat;
};

/**
 * Get available carat weights
 */
export const getAvailableCarats = () => {
    return [...new Set(diamondOptions.map(d => d.carat))].sort((a, b) => a - b);
};
