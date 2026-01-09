/**
 * Metal types available for jewellery customization
 * Prices are per gram in INR
 */
export const metalTypes = [
    {
        id: 'metal_001',
        name: 'Yellow Gold',
        type: 'gold',
        purity: '24K',
        purityPercentage: 99.9,
        pricePerGram: 6800,
        description: 'Pure gold with rich yellow color',
        color: '#FFD700',
        popular: false
    },
    {
        id: 'metal_002',
        name: 'Yellow Gold',
        type: 'gold',
        purity: '22K',
        purityPercentage: 91.6,
        pricePerGram: 6200,
        description: 'Traditional gold purity, ideal for Indian jewellery',
        color: '#FFD700',
        popular: true
    },
    {
        id: 'metal_003',
        name: 'Yellow Gold',
        type: 'gold',
        purity: '18K',
        purityPercentage: 75.0,
        pricePerGram: 5100,
        description: 'Durable gold alloy, perfect for daily wear',
        color: '#FFD700',
        popular: true
    },
    {
        id: 'metal_004',
        name: 'Yellow Gold',
        type: 'gold',
        purity: '14K',
        purityPercentage: 58.3,
        pricePerGram: 3950,
        description: 'Affordable and strong gold option',
        color: '#FFD700',
        popular: false
    },
    {
        id: 'metal_005',
        name: 'White Gold',
        type: 'gold',
        purity: '18K',
        purityPercentage: 75.0,
        pricePerGram: 5300,
        description: 'Elegant white gold with rhodium plating',
        color: '#E5E4E2',
        popular: true
    },
    {
        id: 'metal_006',
        name: 'White Gold',
        type: 'gold',
        purity: '14K',
        purityPercentage: 58.3,
        pricePerGram: 4100,
        description: 'Contemporary white gold finish',
        color: '#E5E4E2',
        popular: false
    },
    {
        id: 'metal_007',
        name: 'Rose Gold',
        type: 'gold',
        purity: '18K',
        purityPercentage: 75.0,
        pricePerGram: 5200,
        description: 'Romantic rose gold with copper alloy',
        color: '#B76E79',
        popular: true
    },
    {
        id: 'metal_008',
        name: 'Rose Gold',
        type: 'gold',
        purity: '14K',
        purityPercentage: 58.3,
        pricePerGram: 4000,
        description: 'Trendy rose gold option',
        color: '#B76E79',
        popular: false
    },
    {
        id: 'metal_009',
        name: 'Platinum',
        type: 'platinum',
        purity: '950',
        purityPercentage: 95.0,
        pricePerGram: 3500,
        description: 'Premium platinum, hypoallergenic and durable',
        color: '#E5E4E2',
        popular: true
    },
    {
        id: 'metal_010',
        name: 'Platinum',
        type: 'platinum',
        purity: '900',
        purityPercentage: 90.0,
        pricePerGram: 3300,
        description: 'Platinum alloy for enhanced strength',
        color: '#E5E4E2',
        popular: false
    }
];

/**
 * Get metal types by type (gold, platinum, etc.)
 */
export const getMetalTypesByType = (type) => {
    return metalTypes.filter(metal => metal.type === type);
};

/**
 * Get popular metal types
 */
export const getPopularMetalTypes = () => {
    return metalTypes.filter(metal => metal.popular);
};

/**
 * Get metal type by ID
 */
export const getMetalTypeById = (metalId) => {
    return metalTypes.find(metal => metal.id === metalId);
};

/**
 * Calculate metal cost based on weight
 */
export const calculateMetalCost = (metalId, weightInGrams) => {
    const metal = getMetalTypeById(metalId);
    if (!metal) return 0;
    return metal.pricePerGram * weightInGrams;
};
