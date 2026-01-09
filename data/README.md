# Jewellery Data Models

In-memory data models for a jewellery product detail page with realistic sample values.

## 📁 Data Structure

### Products (`products.js`)
Product catalog with base information:
- **id**: Unique product identifier
- **name**: Product name
- **description**: Detailed description
- **category**: Product category (rings, necklaces, earrings)
- **baseMakingCharge**: Base making charge in INR
- **imageUrl**: Product image path
- **featured**: Whether product is featured

**Sample Products:**
- Eternal Elegance Diamond Ring
- Royal Heritage Gold Necklace
- Classic Diamond Studs
- Infinity Love Band
- Radiant Halo Engagement Ring
- Pearl Drop Earrings

### Metal Types (`metalTypes.js`)
Available metals with pricing:
- **id**: Unique metal identifier
- **name**: Metal name (Yellow Gold, White Gold, Rose Gold, Platinum)
- **type**: Metal type category
- **purity**: Purity level (24K, 22K, 18K, 14K, 950, 900)
- **purityPercentage**: Actual purity percentage
- **pricePerGram**: Current price per gram in INR
- **description**: Metal description
- **color**: Hex color code for UI
- **popular**: Whether this is a popular option

**Available Options:**
- Yellow Gold: 24K, 22K, 18K, 14K
- White Gold: 18K, 14K
- Rose Gold: 18K, 14K
- Platinum: 950, 900

### Diamond Options (`diamondOptions.js`)
Diamond specifications and pricing:
- **id**: Unique diamond identifier
- **carat**: Diamond weight (0.25 to 2.00 carats)
- **clarity**: Clarity grade (VVS1, VS1, VS2, SI1)
- **color**: Color grade (D, E, F, G, H)
- **cut**: Cut quality (Excellent, Very Good, Good)
- **pricePerCarat**: Price per carat in INR
- **certification**: Certification body (GIA, IGI)
- **popular**: Whether this is a popular option

**Carat Weights Available:**
- 0.25ct, 0.50ct, 0.75ct, 1.00ct, 1.50ct, 2.00ct

### Ring Sizes (`ringSizes.js`)
International ring sizing standards:
- **id**: Unique size identifier
- **usSize**: US ring size (3 to 12)
- **ukSize**: UK ring size (F to X)
- **euSize**: EU ring size (44 to 66)
- **diameter**: Inner diameter in mm
- **circumference**: Inner circumference in mm
- **description**: Size description (XS, S, M, L, XL)
- **popular**: Whether this is a popular size

**Size Guide:**
- Women's average: US 6 (UK L, EU 51)
- Men's average: US 9 (UK R, EU 59)

### Inventory (`inventory.js`)
Stock tracking for product customizations:
- **id**: Unique inventory identifier
- **productId**: Reference to product
- **metalId**: Reference to metal type
- **diamondId**: Reference to diamond option (nullable)
- **sizeId**: Reference to ring size (nullable)
- **quantity**: Available quantity
- **estimatedWeight**: Weight in grams
- **leadTimeDays**: Lead time (0 = in stock)
- **location**: Showroom location

**Showroom Locations:**
- Mumbai Showroom (Zaveri Bazaar)
- Delhi Showroom (Chandni Chowk)
- Bangalore Showroom (MG Road)

## 🚀 Usage

### Import All Data
```javascript
import {
  products,
  metalTypes,
  diamondOptions,
  ringSizes,
  inventory,
  getProductById,
  calculateTotalPrice
} from './data/index.js';
```

### Get Product Details
```javascript
import { getProductById } from './data/index.js';

const product = getProductById('prod_001');
console.log(product.name); // "Eternal Elegance Diamond Ring"
```

### Check Availability
```javascript
import { checkAvailability, isInStock } from './data/index.js';

const available = checkAvailability('prod_001', 'metal_003', 'diamond_003', 'size_007');
const inStock = isInStock('prod_001', 'metal_003', 'diamond_003', 'size_007');
```

### Calculate Price
```javascript
import { calculateTotalPrice } from './data/index.js';

const pricing = await calculateTotalPrice(
  'prod_001',      // Eternal Elegance Ring
  'metal_003',     // 18K Yellow Gold
  'diamond_003',   // 0.50ct VVS1 D
  'size_007'       // US Size 6
);

console.log(pricing.breakdown);
// {
//   metalCost: 17850,      // 3.5g × ₹5100/g
//   diamondCost: 90000,    // 0.50ct × ₹180000/ct
//   makingCharge: 2500,
//   subtotal: 110350,
//   gst: 3310.50,          // 3% GST
//   total: 113660.50
// }
```

### Filter Options
```javascript
import {
  getPopularMetalTypes,
  getPopularDiamonds,
  getPopularRingSizes,
  getDiamondsByCarat
} from './data/index.js';

const popularMetals = getPopularMetalTypes();
const popularDiamonds = getPopularDiamonds();
const popularSizes = getPopularRingSizes();
const halfCaratDiamonds = getDiamondsByCarat(0.50);
```

## 💰 Pricing Logic

Total Price = Metal Cost + Diamond Cost + Making Charge + GST

- **Metal Cost** = Weight (grams) × Price per gram
- **Diamond Cost** = Carat weight × Price per carat
- **Making Charge** = Fixed charge per product
- **GST** = 3% on subtotal

## 📊 Sample Data Statistics

- **6 Products** across 3 categories
- **10 Metal Options** (Gold & Platinum)
- **14 Diamond Options** (6 carat weights)
- **19 Ring Sizes** (US 3 to 12)
- **16 Inventory Items** across 3 showrooms

## 🎯 Use Cases

1. **Product Detail Page**: Display product with customization options
2. **Price Calculator**: Real-time price updates based on selections
3. **Availability Checker**: Show stock status and lead times
4. **Showroom Locator**: Find products at specific locations
5. **Comparison Tool**: Compare different metal/diamond combinations
