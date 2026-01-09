/**
 * Pricing Service Examples
 * 
 * Run this file to see pricing calculations in action:
 * node examples/pricing-examples.js
 */

import { calculatePrice, validatePricingInput } from '../services/pricing.service.js';

console.log('='.repeat(80));
console.log('PRICING SERVICE EXAMPLES');
console.log('='.repeat(80));

// Example 1: Diamond Ring (No Exchange)
console.log('\n📍 Example 1: Eternal Elegance Diamond Ring (No Exchange)');
console.log('-'.repeat(80));
try {
    const price1 = calculatePrice({
        productId: 'prod_001',
        metalId: 'metal_003',     // 18K Yellow Gold
        diamondId: 'diamond_003', // 0.50ct VVS1 D
        ringSizeId: 'size_007'    // US Size 6
    });

    console.log('Input:');
    console.log('  Product: Eternal Elegance Diamond Ring');
    console.log('  Metal: 18K Yellow Gold');
    console.log('  Diamond: 0.50ct VVS1 D');
    console.log('  Size: US 6');
    console.log('\nPrice Breakdown:');
    console.log(`  Metal Cost:     ₹${price1.metalCost.toLocaleString('en-IN')}`);
    console.log(`  Diamond Cost:   ₹${price1.diamondCost.toLocaleString('en-IN')}`);
    console.log(`  Making Charge:  ₹${price1.makingCharge.toLocaleString('en-IN')}`);
    console.log(`  Subtotal:       ₹${price1.subtotal.toLocaleString('en-IN')}`);
    console.log(`  Tax (3% GST):   ₹${price1.tax.toLocaleString('en-IN')}`);
    console.log(`  Discount:       ₹${price1.discount.toLocaleString('en-IN')}`);
    console.log(`  ───────────────────────────────`);
    console.log(`  FINAL PRICE:    ₹${price1.finalPrice.toLocaleString('en-IN')}`);
} catch (error) {
    console.error('❌ Error:', error.message);
}

// Example 2: Diamond Ring (With Exchange)
console.log('\n📍 Example 2: Eternal Elegance Diamond Ring (With Exchange)');
console.log('-'.repeat(80));
try {
    const price2 = calculatePrice({
        productId: 'prod_001',
        metalId: 'metal_003',
        diamondId: 'diamond_003',
        ringSizeId: 'size_007',
        exchange: true            // 5% exchange discount
    });

    console.log('Input:');
    console.log('  Product: Eternal Elegance Diamond Ring');
    console.log('  Metal: 18K Yellow Gold');
    console.log('  Diamond: 0.50ct VVS1 D');
    console.log('  Size: US 6');
    console.log('  Exchange: YES (5% discount)');
    console.log('\nPrice Breakdown:');
    console.log(`  Metal Cost:     ₹${price2.metalCost.toLocaleString('en-IN')}`);
    console.log(`  Diamond Cost:   ₹${price2.diamondCost.toLocaleString('en-IN')}`);
    console.log(`  Making Charge:  ₹${price2.makingCharge.toLocaleString('en-IN')}`);
    console.log(`  Subtotal:       ₹${price2.subtotal.toLocaleString('en-IN')}`);
    console.log(`  Tax (3% GST):   ₹${price2.tax.toLocaleString('en-IN')}`);
    console.log(`  Discount (5%):  -₹${price2.discount.toLocaleString('en-IN')}`);
    console.log(`  ───────────────────────────────`);
    console.log(`  FINAL PRICE:    ₹${price2.finalPrice.toLocaleString('en-IN')}`);
    console.log(`\n  💰 You save ₹${(price2.discount).toLocaleString('en-IN')} with exchange!`);
} catch (error) {
    console.error('❌ Error:', error.message);
}

// Example 3: Plain Band (No Diamond)
console.log('\n📍 Example 3: Infinity Love Band (No Diamond)');
console.log('-'.repeat(80));
try {
    const price3 = calculatePrice({
        productId: 'prod_004',
        metalId: 'metal_003',     // 18K Yellow Gold
        ringSizeId: 'size_011'    // US Size 8
    });

    console.log('Input:');
    console.log('  Product: Infinity Love Band');
    console.log('  Metal: 18K Yellow Gold');
    console.log('  Diamond: None');
    console.log('  Size: US 8');
    console.log('\nPrice Breakdown:');
    console.log(`  Metal Cost:     ₹${price3.metalCost.toLocaleString('en-IN')}`);
    console.log(`  Diamond Cost:   ₹${price3.diamondCost.toLocaleString('en-IN')}`);
    console.log(`  Making Charge:  ₹${price3.makingCharge.toLocaleString('en-IN')}`);
    console.log(`  Subtotal:       ₹${price3.subtotal.toLocaleString('en-IN')}`);
    console.log(`  Tax (3% GST):   ₹${price3.tax.toLocaleString('en-IN')}`);
    console.log(`  Discount:       ₹${price3.discount.toLocaleString('en-IN')}`);
    console.log(`  ───────────────────────────────`);
    console.log(`  FINAL PRICE:    ₹${price3.finalPrice.toLocaleString('en-IN')}`);
} catch (error) {
    console.error('❌ Error:', error.message);
}

// Example 4: Platinum Ring with Premium Diamond
console.log('\n📍 Example 4: Radiant Halo Ring (Platinum + 1ct Diamond)');
console.log('-'.repeat(80));
try {
    const price4 = calculatePrice({
        productId: 'prod_005',
        metalId: 'metal_009',     // Platinum 950
        diamondId: 'diamond_009', // 1.00ct VS1 F
        ringSizeId: 'size_007'
    });

    console.log('Input:');
    console.log('  Product: Radiant Halo Engagement Ring');
    console.log('  Metal: Platinum 950');
    console.log('  Diamond: 1.00ct VS1 F');
    console.log('  Size: US 6');
    console.log('\nPrice Breakdown:');
    console.log(`  Metal Cost:     ₹${price4.metalCost.toLocaleString('en-IN')}`);
    console.log(`  Diamond Cost:   ₹${price4.diamondCost.toLocaleString('en-IN')}`);
    console.log(`  Making Charge:  ₹${price4.makingCharge.toLocaleString('en-IN')}`);
    console.log(`  Subtotal:       ₹${price4.subtotal.toLocaleString('en-IN')}`);
    console.log(`  Tax (3% GST):   ₹${price4.tax.toLocaleString('en-IN')}`);
    console.log(`  Discount:       ₹${price4.discount.toLocaleString('en-IN')}`);
    console.log(`  ───────────────────────────────`);
    console.log(`  FINAL PRICE:    ₹${price4.finalPrice.toLocaleString('en-IN')}`);
} catch (error) {
    console.error('❌ Error:', error.message);
}

// Example 5: Necklace (No Size)
console.log('\n📍 Example 5: Royal Heritage Gold Necklace');
console.log('-'.repeat(80));
try {
    const price5 = calculatePrice({
        productId: 'prod_002',
        metalId: 'metal_002'      // 22K Yellow Gold
    });

    console.log('Input:');
    console.log('  Product: Royal Heritage Gold Necklace');
    console.log('  Metal: 22K Yellow Gold');
    console.log('  Diamond: None');
    console.log('  Size: N/A (necklace)');
    console.log('\nPrice Breakdown:');
    console.log(`  Metal Cost:     ₹${price5.metalCost.toLocaleString('en-IN')}`);
    console.log(`  Diamond Cost:   ₹${price5.diamondCost.toLocaleString('en-IN')}`);
    console.log(`  Making Charge:  ₹${price5.makingCharge.toLocaleString('en-IN')}`);
    console.log(`  Subtotal:       ₹${price5.subtotal.toLocaleString('en-IN')}`);
    console.log(`  Tax (3% GST):   ₹${price5.tax.toLocaleString('en-IN')}`);
    console.log(`  Discount:       ₹${price5.discount.toLocaleString('en-IN')}`);
    console.log(`  ───────────────────────────────`);
    console.log(`  FINAL PRICE:    ₹${price5.finalPrice.toLocaleString('en-IN')}`);
} catch (error) {
    console.error('❌ Error:', error.message);
}

// Example 6: Error Handling - Missing Required Field
console.log('\n📍 Example 6: Error Handling - Missing Required Field');
console.log('-'.repeat(80));
try {
    calculatePrice({
        productId: 'prod_001'
        // Missing metalId
    });
} catch (error) {
    console.error('❌ Expected Error:', error.message);
}

// Example 7: Error Handling - Invalid Product ID
console.log('\n📍 Example 7: Error Handling - Invalid Product ID');
console.log('-'.repeat(80));
try {
    calculatePrice({
        productId: 'invalid_product',
        metalId: 'metal_003'
    });
} catch (error) {
    console.error('❌ Expected Error:', error.message);
}

// Example 8: Input Validation
console.log('\n📍 Example 8: Input Validation');
console.log('-'.repeat(80));
const validation = validatePricingInput({
    productId: 'prod_001'
    // Missing metalId
});
console.log('Validation Result:');
console.log(`  Valid: ${validation.valid}`);
console.log(`  Errors: ${validation.errors.join(', ')}`);

console.log('\n' + '='.repeat(80));
console.log('END OF EXAMPLES');
console.log('='.repeat(80) + '\n');
