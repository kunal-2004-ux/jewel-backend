import express from 'express';
import { checkInventory, validateInventoryInput } from '../services/inventory.service.js';

const router = express.Router();

/**
 * POST /check - Check inventory availability
 */
router.post('/check', (req, res) => {
    try {
        const validation = validateInventoryInput(req.body);

        if (!validation.valid) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: validation.errors
            });
        }

        const availability = checkInventory(req.body);

        res.status(200).json({
            success: true,
            data: {
                available: availability.available,
                quantity: availability.quantity,
                deliveryBy: availability.deliveryBy,
                location: availability.location || null,
                leadTimeDays: availability.leadTimeDays,
                message: availability.message
            }
        });

    } catch (error) {
        console.error('Inventory check error:', error);

        let statusCode = 500;
        if (error.message.includes('not found')) {
            statusCode = 404;
        } else if (
            error.message.includes('required') ||
            error.message.includes('Invalid') ||
            error.message.includes('not currently available')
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
