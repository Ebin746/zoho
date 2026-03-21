# 🚀 Zoho Backend

> _An orchestrating backend for e-commerce, unifying Shopify products and orders, dynamic deals from Google Sheets, and robust OTP-based customer verification via Twilio._

![Language](https://img.shields.io/badge/TypeScript-black?logo=typescript)
![Framework](https://img.shields.io/badge/Express-black?logo=express)
![Auth](https://img.shields.io/badge/Auth-OTP-blue)
![DB](https://img.shields.io/badge/MongoDB-green?logo=mongodb&logoColor=white)

## 📖 Overview

Managing diverse e-commerce operations, from product listings and promotional deals to secure customer interactions and order fulfillment, often requires integrating disparate services. This project implements a unified backend that centralizes these workflows, offering a single point of control for dynamic retail environments. It leverages Shopify for core product and order management, Google Sheets for real-time deal synchronization, and Twilio for critical OTP verification, ensuring a cohesive and efficient transactional experience. Businesses seeking to streamline their multi-platform e-commerce presence and enhance customer engagement through integrated services are the primary users.

## ✨ Features

**🛒 For Customers**
- Browse products sourced directly from Shopify.
- Discover dynamic promotional deals managed via Google Sheets.
- Manage a session-based shopping cart: add, remove, and clear items.
- Schedule new orders directly into Shopify.
- Track existing orders by email.
- Request returns for unshipped orders.
- Verify phone numbers using one-time passwords (OTP).

**🛠️ For Developers / Admins**
- Centralized API for product and order management through Shopify integration.
- Dynamic deals updated from external Google Sheets.
- Automated email confirmations for scheduled orders.
- Secure session management for persistent cart functionality.
- OTP generation and verification through Twilio API.
- Global error handling for consistent API responses.

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| Node.js | JavaScript runtime environment |
| Express | Web application framework for API routes |
| MongoDB | NoSQL database for flexible data storage |
| Mongoose | Object Data Modeling (ODM) for MongoDB |
| Twilio | Sending and verifying One-Time Passwords (OTP) |
| Shopify API | E-commerce platform integration for products and orders |
| Google Sheets API | Dynamic content management for deals |
| `axios` | Promise-based HTTP client for external API calls |
| `dotenv` | Environment variable management |
| `uuid` | Generation of unique identifiers for sessions |
| `cookie-parser` | Middleware for parsing HTTP request cookies |
| `cors` | Middleware for enabling Cross-Origin Resource Sharing |

## 🚀 Getting Started

### Prerequisites
- Node.js
- MongoDB instance (local or hosted)

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/owner/repo.git
    cd zoho/backend
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

### Environment Variables

Create a `.env` file in the `backend/` directory with the following variables:

| Variable | Required | Description |
|---|---|---|
| `PORT` | ✅ | Port for the Express server to listen on (e.g., `4000`) |
| `MONGODB_URL` | ✅ | MongoDB connection string (e.g., `mongodb://localhost:27017/zoho_db`) |
| `SHOPIFY_STORE_DOMAIN` | ✅ | Your Shopify store domain (e.g., `your-store-name.myshopify.com`) |
| `SHOPIFY_ADMIN_TOKEN` | ✅ | Shopify Admin API access token |
| `SHOPIFY_API_VERSION` | ✅ | Shopify API version (e.g., `2024-07`) |
| `SHEETS_KEYFILE_PATH` | ✅ | Path to your Google Sheets service account key JSON file (e.g., `./src/config/sheets-service-key.json`) |
| `SHEET_ID` | ✅ | Google Sheet ID for deals data |
| `SHEET_RANGE` | ✅ | Range within the Google Sheet containing deal data (e.g., `Sheet1!A:Z`) |
| `TWILIO_ACCOUNT_SID` | ✅ | Twilio Account SID |
| `TWILIO_AUTH_TOKEN` | ✅ | Twilio Auth Token |
| `EMAIL_USER` | ❌ | Email address for sending order confirmations (if email feature enabled) |
| `EMAIL_PASS` | ❌ | Password for the `EMAIL_USER` (if email feature enabled) |

### Running Locally

```bash
npm run dev
```

## 🗂️ Project Structure

```
├── backend/         # Main application directory for server-side logic
├── backend/src/     # Source code for the backend application
├── backend/src/config/       # Database connection, API configurations, and service keys
├── backend/src/controllers/  # Request handlers for API endpoints
├── backend/src/middlewares/  # Express middleware functions
├── backend/src/models/       # Mongoose schemas for database entities
├── backend/src/services/     # Business logic and external API integrations
└── backend/src/utils/        # Utility functions like error handling and email sending
```

## 📡 API Reference

All API routes are prefixed with `/api`.

**`GET /api/deals`**
Retrieves a list of dynamic promotional deals from the configured Google Sheet.

**`GET /api/products/:id`**
Fetches detailed information for a specific product from Shopify using its ID.

**`POST /api/cart`**
Adds an item to the user's session-based shopping cart.
| Name | Type | Description |
|---|---|---|
| `productId` | `string` | The unique identifier of the product. |
| `variantId` | `string` | The unique identifier of the product variant. |
| `title` | `string` | The title of the product. |
| `price` | `number` | The price of the product. |
| `quantity` | `number` | The quantity to add (defaults to 1). |

```json
{
  "success": true,
  "cart": {
    "sessionId": "a1b2c3d4-e5f6-7890-1234-567890abcdef",
    "items": [
      {
        "productId": "prod123",
        "variantId": "var456",
        "title": "Example Product",
        "price": 29.99,
        "quantity": 2
      }
    ],
    "updatedAt": "2024-07-20T12:00:00.000Z"
  }
}
```

**`POST /api/orders/schedule`**
Schedules a new order in Shopify and optionally sends a confirmation email.
| Name | Type | Description |
|---|---|---|
| `productId` | `string` | ID of the product. |
| `variantId` | `string` | ID of the product variant. |
| `name` | `string` | Customer's full name. |
| `email` | `string` | Customer's email address. |
| `phone` | `string` | Customer's phone number. |
| `quantity` | `number` | Quantity of the item to order. |
| `location` | `string` | Shipping address or preferred pickup location. |

```json
{
  "success": true,
  "message": "Order scheduled successfully",
  "order": {
    "id": 1234567890,
    "email": "customer@example.com",
    "financial_status": "pending",
    "line_items": [
      {
        "variant_id": 987654321,
        "quantity": 1,
        "properties": [
          { "name": "Phone", "value": "123-456-7890" }
        ]
      }
    ],
    "shipping_address": {
      "name": "John Doe",
      "address1": "123 Main St",
      "phone": "123-456-7890"
    }
  }
}
```

**`POST /api/orders/return`**
Submits a return request for a given order, provided it has not been dispatched.
| Name | Type | Description |
|---|---|---|
| `orderId` | `string` | The ID of the order to return. |
| `email` | `string` | The customer's email associated with the order. |
| `reason` | `string` | Optional reason for the return. |

```json
{
  "success": true,
  "message": "Return request submitted successfully",
  "orderId": 1234567890
}
```

**`POST /api/otp/send`**
Initiates the sending of a One-Time Password (OTP) to the specified phone number via Twilio.
| Name | Type | Description |
|---|---|---|
| `phone` | `string` | The phone number to send the OTP to. |

```json
{
  "success": true,
  "result": {
    "status": "pending",
    "to": "+15551234567"
  }
}
```

**`POST /api/otp/verify`**
Verifies the provided OTP code against the given phone number using Twilio.
| Name | Type | Description |
|---|---|---|
| `phone` | `string` | The phone number that received the OTP. |
| `code` | `string` | The OTP code to verify. |

```json
{
  "success": true,
  "verified": {
    "status": "approved",
    "to": "+15551234567"
  }
}
