# Bytive Backend

A Node.js backend project using Express with ES6 syntax.

## Features

- Express.js framework
- ES6 module syntax
- Health check endpoint
- Error handling middleware
- JSON request/response support

## Project Structure

```
bytive/
├── app.js                   # Express application setup
├── server.js                # Server entry point
├── package.json             # Project dependencies
├── .gitignore               # Git ignore rules
├── README.md                # Project documentation
├── data/                    # In-memory data models
│   ├── products.js          # Product catalog
│   ├── metalTypes.js        # Metal options with pricing
│   ├── diamondOptions.js    # Diamond specifications
│   ├── ringSizes.js         # Ring sizing standards
│   ├── inventory.js         # Stock tracking
│   ├── index.js             # Central data export
│   └── README.md            # Data documentation
├── routes/                  # API route handlers
│   ├── product.routes.js    # Product endpoints
│   ├── pricing.routes.js    # Pricing endpoints
│   └── inventory.routes.js  # Inventory endpoints
├── services/                # Business logic services
│   ├── pricing.service.js   # Price calculation logic
│   └── inventory.service.js # Inventory availability logic
└── examples/                # Usage examples
    └── pricing-examples.js  # Pricing service examples
```

## Installation

Install dependencies:

```bash
npm install
```

## Running the Server

### Production mode:
```bash
npm start
```

### Development mode (with auto-restart):
```bash
npm run dev
```

The server will start on port 3000 by default (or the port specified in the `PORT` environment variable).

## API Endpoints

### Health Check
- **GET** `/health`
- Returns server status and timestamp

**Response:**
```json
{
  "status": "OK",
  "message": "Server is running",
  "timestamp": "2026-01-09T01:20:18.000Z"
}
```

### Products

#### List All Products
- **GET** `/api/products`
- Returns a list of all products with basic information

**Response:**
```json
{
  "success": true,
  "count": 6,
  "data": [
    {
      "id": "prod_001",
      "name": "Eternal Elegance Diamond Ring",
      "category": "rings",
      "featured": true,
      "imageUrl": "/images/products/eternal-elegance-ring.jpg"
    }
    // ... more products
  ]
}
```

#### Get Product Details
- **GET** `/api/products/:id`
- Returns full product details with available customization options

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "prod_001",
    "name": "Eternal Elegance Diamond Ring",
    "description": "A timeless solitaire ring...",
    "category": "rings",
    "baseMakingCharge": 2500,
    "imageUrl": "/images/products/eternal-elegance-ring.jpg",
    "featured": true,
    "customizable": true,
    "customizationOptions": {
      "metals": [
        {
          "id": "metal_003",
          "name": "Yellow Gold",
          "type": "gold",
          "purity": "18K",
          "description": "Durable gold alloy...",
          "color": "#FFD700",
          "popular": true
        }
        // ... more metals
      ],
      "diamonds": [
        {
          "id": "diamond_003",
          "carat": 0.50,
          "clarity": "VVS1",
          "color": "D",
          "cut": "Excellent",
          "description": "Premium half carat diamond",
          "certification": "GIA",
          "popular": true
        }
        // ... more diamonds
      ],
      "sizes": [
        {
          "id": "size_007",
          "usSize": 6,
          "ukSize": "L",
          "euSize": 51,
          "diameter": 16.5,
          "circumference": 51.9,
          "description": "Medium",
          "popular": true
        }
        // ... more sizes
      ]
    }
  }
}
```

**Notes:**
- `customizable`: Boolean flag indicating if product has customization options
- `diamonds` and `sizes`: Return empty arrays `[]` instead of `null` when not applicable (better for frontend handling)

**Error Response (404):**
```json
{
  "success": false,
  "message": "Product with id 'prod_999' not found"
}
```

### Pricing

#### Calculate Price
- **POST** `/api/price/calculate`
- Calculates the final price for a customized jewellery product

**Request Body:**
```json
{
  "productId": "prod_001",
  "metalId": "metal_003",
  "diamondId": "diamond_003",
  "ringSizeId": "size_007",
  "exchange": false
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "metalCost": 17850.00,
    "diamondCost": 90000.00,
    "makingCharge": 2500.00,
    "subtotal": 110350.00,
    "tax": 3310.50,
    "discount": 0.00,
    "finalPrice": 113660.50,
    "breakdown": {
      "metal": {
        "name": "Yellow Gold",
        "purity": "18K",
        "weight": 3.5,
        "pricePerGram": 5100
      },
      "diamond": {
        "carat": 0.50,
        "clarity": "VVS1",
        "color": "D",
        "pricePerCarat": 180000
      },
      "taxRate": 0.03,
      "exchangeApplied": false,
      "exchangeRate": 0
    }
  }
}
```

**Error Response (400 - Validation):**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": ["metalId is required"]
}
```

**Error Response (404 - Not Found):**
```json
{
  "success": false,
  "message": "Product with id 'prod_999' not found"
}
```

**Error Response (400 - Inventory Not Found):**
```json
{
  "success": false,
  "message": "No inventory found for the selected combination: ..."
}
```

### Inventory

#### Check Inventory
- **POST** `/api/inventory/check`
- Checks availability for a customized jewellery product

**Request Body:**
```json
{
  "productId": "prod_001",
  "metalId": "metal_003",
  "diamondId": "diamond_003",
  "ringSizeId": "size_007"
}
```

**Response (200 - Available):**
```json
{
  "success": true,
  "data": {
    "available": true,
    "quantity": 3,
    "deliveryBy": "2026-01-11",
    "location": "Mumbai Showroom",
    "leadTimeDays": 0,
    "message": null
  }
}
```

**Response (200 - Not Available):**
```json
{
  "success": true,
  "data": {
    "available": false,
    "quantity": 0,
    "deliveryBy": null,
    "location": null,
    "leadTimeDays": null,
    "message": "This combination is not currently available"
  }
}
```

**Error Response (400 - Validation):**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": ["metalId is required"]
}
```

**Error Response (404 - Not Found):**
```json
{
  "success": false,
  "message": "Product with id 'prod_999' not found"
}
```

## Services

### Pricing Service

Pure business logic service for calculating jewellery product prices with detailed breakdowns.

**Import:**
```javascript
import { calculatePrice, validatePricingInput } from './services/pricing.service.js';
```

**Calculate Price:**
```javascript
const priceBreakdown = calculatePrice({
  productId: 'prod_001',
  metalId: 'metal_003',
  diamondId: 'diamond_003',
  ringSizeId: 'size_007',
  exchange: false
});
```

**Response:**
```javascript
{
  metalCost: 17850.00,
  diamondCost: 90000.00,
  makingCharge: 2500.00,
  subtotal: 110350.00,
  tax: 3310.50,           // 3% GST
  discount: 0.00,         // 5% if exchange = true
  finalPrice: 113660.50,
  breakdown: {
    metal: { name, purity, weight, pricePerGram },
    diamond: { carat, clarity, color, pricePerCarat },
    taxRate: 0.03,
    exchangeApplied: false,
    exchangeRate: 0
  }
}
```

**Pricing Formula:**
```
Metal Cost = weight × pricePerGram
Diamond Cost = carat × pricePerCarat (if applicable)
Subtotal = metalCost + diamondCost + makingCharge
Tax = subtotal × 3%
Discount = exchange ? (subtotal × 5%) : 0
Final Price = subtotal + tax - discount
```

**Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `productId` | string | Yes | Product ID from products data |
| `metalId` | string | Yes | Metal type ID from metalTypes data |
| `diamondId` | string | No | Diamond option ID (optional) |
| `ringSizeId` | string | No | Ring size ID (optional) |
| `exchange` | boolean | No | Exchange discount flag (default: false) |

**Error Handling:**

The service throws descriptive errors for:
- Missing required inputs (`productId`, `metalId`)
- Invalid product, metal, diamond, or size IDs
- Inventory combination not found

**Example with Exchange Discount:**
```javascript
const price = calculatePrice({
  productId: 'prod_001',
  metalId: 'metal_003',
  diamondId: 'diamond_003',
  ringSizeId: 'size_007',
  exchange: true  // 5% discount applied
});

// Result:
// finalPrice: 108143.00 (saved ₹5,517.50 with exchange)
```

**Run Examples:**
```bash
node examples/pricing-examples.js
```

### Inventory Service

Pure business logic service for checking product availability and delivery estimates.

**Import:**
```javascript
import { checkInventory, validateInventoryInput } from './services/inventory.service.js';
```

**Check Inventory:**
```javascript
const availability = checkInventory({
  productId: 'prod_001',
  metalId: 'metal_003',
  diamondId: 'diamond_003',
  ringSizeId: 'size_007'
});
```

**Response (Available):**
```javascript
{
  available: true,
  quantity: 3,
  deliveryBy: "2026-01-11",  // YYYY-MM-DD format
  location: "Mumbai Showroom",
  leadTimeDays: 0
}
```

**Response (Not Available):**
```javascript
{
  available: false,
  quantity: 0,
  deliveryBy: null,
  message: "This combination is not currently available"
}
```

**Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `productId` | string | Yes | Product ID from products data |
| `metalId` | string | Yes | Metal type ID from metalTypes data |
| `diamondId` | string | No | Diamond option ID (optional) |
| `ringSizeId` | string | No | Ring size ID (optional) |

**Delivery Calculation:**
- In stock (leadTimeDays = 0): +2 business days
- Custom order: Current date + leadTimeDays

**Error Handling:**

The service throws descriptive errors for:
- Missing required inputs (`productId`, `metalId`)
- Invalid product, metal, diamond, or size IDs

## Database Choice

### Current Implementation: In-Memory Data Structures

This project uses **in-memory JavaScript objects and arrays** to store data. This approach was chosen for the following reasons:

**Advantages:**
- ✅ **Zero Setup Required**: No database installation or configuration needed
- ✅ **Fast Development**: Immediate focus on business logic and API design
- ✅ **Easy Testing**: Simple to run and test without external dependencies
- ✅ **Clear Data Modeling**: Demonstrates understanding of data relationships and structure
- ✅ **Assignment Compliance**: Meets the guideline that "mock or in-memory data" is acceptable

**Production Migration Path:**

For a production system, this can easily migrate to:

1. **PostgreSQL (Recommended for this use case)**
   - Strong relational data model (products → inventory → metals/diamonds/sizes)
   - ACID compliance for inventory management
   - Excellent support for complex queries and joins
   - JSON support for flexible product attributes

2. **MongoDB (Alternative)**
   - Flexible schema for product customization options
   - Good for rapid iteration and changing requirements
   - Easy horizontal scaling

**Migration would involve:**
- Creating database schemas matching current data models
- Implementing a data access layer (e.g., using Prisma, Sequelize, or native drivers)
- Adding connection pooling and error handling
- No changes to service layer logic (already database-agnostic)

## Assumptions Made

The following assumptions were made during implementation:

### Business Logic
- **Tax Rate**: Fixed at 3% GST (realistic for jewellery in India)
- **Exchange Discount**: Fixed at 5% when applicable
- **Delivery Time**: In-stock items ship in 2 business days; custom orders use lead time
- **Pricing**: Static pricing is acceptable (real-time gold rates not required per guidelines)

### Data Model
- **Product Customization**: Not all products require diamonds or specific sizes (e.g., necklaces)
- **Inventory Matching**: Inventory items must match exact product + metal + diamond + size combination
- **Weight**: Estimated weight stored in inventory (varies by metal type and size)
- **Popular Items**: Flagged for frontend to highlight common choices

### API Design
- **Validation**: Required fields (productId, metalId) enforced; optional fields (diamondId, ringSizeId) allowed
- **Error Handling**: Descriptive error messages with appropriate HTTP status codes
- **Response Format**: Consistent JSON structure with `success` flag across all endpoints
- **Empty Arrays**: Return `[]` instead of `null` for better frontend handling

### Edge Cases
- **Out of Stock**: Returns availability status without throwing errors
- **Invalid Combinations**: Clear error messages indicating which combination is unavailable
- **Missing Data**: Validation at both route and service layers
- **Price Calculation**: Always calculated on-demand to ensure accuracy

## Environment Variables

- `PORT` - Server port (default: 3000)

## License

ISC
