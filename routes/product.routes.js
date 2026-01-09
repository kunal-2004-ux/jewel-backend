import express from 'express';
import {
    products,
    getProductById,
    metalTypes,
    diamondOptions,
    ringSizes,
    getInventoryByProduct
} from '../data/index.js';

const router = express.Router();

/**
 * GET /products - List all products
 */
router.get('/', (req, res) => {
    try {
        const productList = products.map(product => ({
            id: product.id,
            name: product.name,
            category: product.category,
            featured: product.featured,
            imageUrl: product.imageUrl
        }));

        res.status(200).json({
            success: true,
            count: productList.length,
            data: productList
        });
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch products',
            error: error.message
        });
    }
});

/**
 * GET /products/:id - Get product details with customization options
 */
router.get('/:id', (req, res) => {
    try {
        const { id } = req.params;
        const product = getProductById(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: `Product with id '${id}' not found`
            });
        }

        const inventoryItems = getInventoryByProduct(id);

        const availableMetalIds = [...new Set(inventoryItems.map(item => item.metalId))];
        const availableMetals = metalTypes.filter(metal =>
            availableMetalIds.includes(metal.id)
        ).map(metal => ({
            id: metal.id,
            name: metal.name,
            type: metal.type,
            purity: metal.purity,
            description: metal.description,
            color: metal.color,
            popular: metal.popular
        }));

        const availableDiamondIds = [...new Set(
            inventoryItems
                .map(item => item.diamondId)
                .filter(id => id !== null)
        )];
        const availableDiamonds = diamondOptions.filter(diamond =>
            availableDiamondIds.includes(diamond.id)
        ).map(diamond => ({
            id: diamond.id,
            carat: diamond.carat,
            clarity: diamond.clarity,
            color: diamond.color,
            cut: diamond.cut,
            description: diamond.description,
            certification: diamond.certification,
            popular: diamond.popular
        }));

        const availableSizeIds = [...new Set(
            inventoryItems
                .map(item => item.sizeId)
                .filter(id => id !== null)
        )];
        const availableSizes = ringSizes.filter(size =>
            availableSizeIds.includes(size.id)
        ).map(size => ({
            id: size.id,
            usSize: size.usSize,
            ukSize: size.ukSize,
            euSize: size.euSize,
            diameter: size.diameter,
            circumference: size.circumference,
            description: size.description,
            popular: size.popular
        }));

        const isCustomizable = availableMetals.length > 0 ||
            availableDiamonds.length > 0 ||
            availableSizes.length > 0;

        const productDetails = {
            id: product.id,
            name: product.name,
            description: product.description,
            category: product.category,
            baseMakingCharge: product.baseMakingCharge,
            imageUrl: product.imageUrl,
            featured: product.featured,
            customizable: isCustomizable,
            customizationOptions: {
                metals: availableMetals,
                diamonds: availableDiamonds,
                sizes: availableSizes
            }
        };

        res.status(200).json({
            success: true,
            data: productDetails
        });
    } catch (error) {
        console.error('Error fetching product details:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch product details',
            error: error.message
        });
    }
});

export default router;
