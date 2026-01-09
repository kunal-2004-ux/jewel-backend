/**
 * Product catalog for jewellery items
 * Each product has a base making charge that applies to customization
 */
export const products = [
    {
        id: 'prod_001',
        name: 'Eternal Elegance Diamond Ring',
        description: 'A timeless solitaire ring featuring a brilliant-cut diamond set in your choice of precious metal. Perfect for engagements and special occasions.',
        category: 'rings',
        baseMakingCharge: 2500, // Base making charge in INR
        imageUrl: '/images/products/eternal-elegance-ring.jpg',
        featured: true
    },
    {
        id: 'prod_002',
        name: 'Royal Heritage Gold Necklace',
        description: 'Exquisite traditional necklace with intricate filigree work and optional diamond embellishments. A statement piece for weddings and celebrations.',
        category: 'necklaces',
        baseMakingCharge: 5000,
        imageUrl: '/images/products/royal-heritage-necklace.jpg',
        featured: true
    },
    {
        id: 'prod_003',
        name: 'Classic Diamond Studs',
        description: 'Elegant diamond stud earrings with secure push-back closures. Available in various carat weights and metal options.',
        category: 'earrings',
        baseMakingCharge: 1500,
        imageUrl: '/images/products/classic-diamond-studs.jpg',
        featured: false
    },
    {
        id: 'prod_004',
        name: 'Infinity Love Band',
        description: 'Modern wedding band with infinity symbol design. Sleek and sophisticated, available in multiple metal purities.',
        category: 'rings',
        baseMakingCharge: 1800,
        imageUrl: '/images/products/infinity-love-band.jpg',
        featured: false
    },
    {
        id: 'prod_005',
        name: 'Radiant Halo Engagement Ring',
        description: 'Stunning halo-style engagement ring with a center diamond surrounded by smaller accent diamonds. Maximum brilliance and sparkle.',
        category: 'rings',
        baseMakingCharge: 3500,
        imageUrl: '/images/products/radiant-halo-ring.jpg',
        featured: true
    },
    {
        id: 'prod_006',
        name: 'Pearl Drop Earrings',
        description: 'Graceful pearl drop earrings set in gold with diamond accents. Perfect for formal occasions.',
        category: 'earrings',
        baseMakingCharge: 2200,
        imageUrl: '/images/products/pearl-drop-earrings.jpg',
        featured: false
    }
];

/**
 * Get product by ID
 */
export const getProductById = (productId) => {
    return products.find(product => product.id === productId);
};

/**
 * Get products by category
 */
export const getProductsByCategory = (category) => {
    return products.filter(product => product.category === category);
};

/**
 * Get featured products
 */
export const getFeaturedProducts = () => {
    return products.filter(product => product.featured);
};
