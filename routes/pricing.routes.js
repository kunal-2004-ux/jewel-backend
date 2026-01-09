import express from 'express';
import { calculatePrice, validatePricingInput } from '../services/pricing.service.js';

const router = express.Router();

/**
 * POST /calculate - Calculate price for customized product
 */
router.post('/calculate', (req, res) => {
    try {
        const validation = validatePricingInput(req.body);

        if (!validation.valid) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: validation.errors
            });
        }

        const priceBreakdown = calculatePrice(req.body);

        res.status(200).json({
            success: true,
            data: priceBreakdown
        });

    } catch (error) {
        console.error('Pricing calculation error:', error);

        let statusCode = 500;
        if (error.message.includes('not found')) {
            statusCode = 404;
        } else if (
            error.message.includes('required') ||
            error.message.includes('Invalid') ||
            error.message.includes('No inventory found')
        ) {
            statusCode = 400;
        }

        res.status(statusCode).json({
            success: false,
            message: error.message,
            error: process.env.NODE_ENV === 'development' ? error.stack : undefined
        });
    }
});

export default router;
