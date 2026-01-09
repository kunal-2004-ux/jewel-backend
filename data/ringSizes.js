/**
 * Ring sizes with multiple measurement standards
 */
export const ringSizes = [
    {
        id: 'size_001',
        usSize: 3,
        ukSize: 'F',
        euSize: 44,
        diameter: 14.1,
        circumference: 44.2,
        description: 'Extra Small',
        popular: false
    },
    {
        id: 'size_002',
        usSize: 3.5,
        ukSize: 'G',
        euSize: 45,
        diameter: 14.5,
        circumference: 45.5,
        description: 'Extra Small',
        popular: false
    },
    {
        id: 'size_003',
        usSize: 4,
        ukSize: 'H',
        euSize: 46,
        diameter: 14.9,
        circumference: 46.8,
        description: 'Small',
        popular: true
    },
    {
        id: 'size_004',
        usSize: 4.5,
        ukSize: 'I',
        euSize: 48,
        diameter: 15.3,
        circumference: 48.0,
        description: 'Small',
        popular: true
    },
    {
        id: 'size_005',
        usSize: 5,
        ukSize: 'J',
        euSize: 49,
        diameter: 15.7,
        circumference: 49.3,
        description: 'Small',
        popular: true
    },
    {
        id: 'size_006',
        usSize: 5.5,
        ukSize: 'K',
        euSize: 50,
        diameter: 16.1,
        circumference: 50.6,
        description: 'Medium',
        popular: true
    },
    {
        id: 'size_007',
        usSize: 6,
        ukSize: 'L',
        euSize: 51,
        diameter: 16.5,
        circumference: 51.9,
        description: 'Medium',
        popular: true
    },
    {
        id: 'size_008',
        usSize: 6.5,
        ukSize: 'M',
        euSize: 52,
        diameter: 16.9,
        circumference: 53.1,
        description: 'Medium',
        popular: true
    },
    {
        id: 'size_009',
        usSize: 7,
        ukSize: 'N',
        euSize: 54,
        diameter: 17.3,
        circumference: 54.4,
        description: 'Medium',
        popular: true
    },
    {
        id: 'size_010',
        usSize: 7.5,
        ukSize: 'O',
        euSize: 55,
        diameter: 17.7,
        circumference: 55.7,
        description: 'Large',
        popular: true
    },
    {
        id: 'size_011',
        usSize: 8,
        ukSize: 'P',
        euSize: 56,
        diameter: 18.1,
        circumference: 57.0,
        description: 'Large',
        popular: true
    },
    {
        id: 'size_012',
        usSize: 8.5,
        ukSize: 'Q',
        euSize: 57,
        diameter: 18.5,
        circumference: 58.3,
        description: 'Large',
        popular: true
    },
    {
        id: 'size_013',
        usSize: 9,
        ukSize: 'R',
        euSize: 59,
        diameter: 19.0,
        circumference: 59.5,
        description: 'Large',
        popular: true
    },
    {
        id: 'size_014',
        usSize: 9.5,
        ukSize: 'S',
        euSize: 60,
        diameter: 19.4,
        circumference: 60.8,
        description: 'Extra Large',
        popular: false
    },
    {
        id: 'size_015',
        usSize: 10,
        ukSize: 'T',
        euSize: 61,
        diameter: 19.8,
        circumference: 62.1,
        description: 'Extra Large',
        popular: true
    },
    {
        id: 'size_016',
        usSize: 10.5,
        ukSize: 'U',
        euSize: 62,
        diameter: 20.2,
        circumference: 63.4,
        description: 'Extra Large',
        popular: false
    },
    {
        id: 'size_017',
        usSize: 11,
        ukSize: 'V',
        euSize: 64,
        diameter: 20.6,
        circumference: 64.6,
        description: 'Extra Large',
        popular: false
    },
    {
        id: 'size_018',
        usSize: 11.5,
        ukSize: 'W',
        euSize: 65,
        diameter: 21.0,
        circumference: 65.9,
        description: 'Extra Large',
        popular: false
    },
    {
        id: 'size_019',
        usSize: 12,
        ukSize: 'X',
        euSize: 66,
        diameter: 21.4,
        circumference: 67.2,
        description: 'Extra Large',
        popular: false
    }
];

/**
 * Get ring size by US size
 */
export const getRingSizeByUS = (usSize) => {
    return ringSizes.find(size => size.usSize === usSize);
};

/**
 * Get ring size by UK size
 */
export const getRingSizeByUK = (ukSize) => {
    return ringSizes.find(size => size.ukSize === ukSize);
};

/**
 * Get ring size by EU size
 */
export const getRingSizeByEU = (euSize) => {
    return ringSizes.find(size => size.euSize === euSize);
};

/**
 * Get popular ring sizes
 */
export const getPopularRingSizes = () => {
    return ringSizes.filter(size => size.popular);
};

/**
 * Get ring size by ID
 */
export const getRingSizeById = (sizeId) => {
    return ringSizes.find(size => size.id === sizeId);
};

/**
 * Ring size guide for gender
 */
export const sizeGuide = {
    women: {
        mostCommon: [5, 5.5, 6, 6.5, 7],
        average: 6
    },
    men: {
        mostCommon: [8, 9, 10, 10.5, 11],
        average: 9
    }
};
