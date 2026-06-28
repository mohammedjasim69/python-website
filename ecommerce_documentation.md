# E-Commerce Website Project Documentation
## Bangladesh Context - Complete Development Guide

---

## 📋 TABLE OF CONTENTS

1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [System Architecture](#system-architecture)
4. [Core Modules](#core-modules)
5. [Bangladesh-Specific Features](#bangladesh-specific-features)
6. [Unique Selling Points](#unique-selling-points)
7. [Database Schema](#database-schema)
8. [API Documentation](#api-documentation)
9. [Development Guidelines](#development-guidelines)
10. [AI Prompts for Development](#ai-prompts-for-development)

---

## 1. PROJECT OVERVIEW

### Mission
Build a scalable, cost-effective e-commerce platform tailored for the Bangladeshi market with unique features that differentiate from competitors like Daraz, Pickaboo, and Evaly.

### Target Audience
- Urban and rural customers across Bangladesh
- Small to medium businesses (SMBs) wanting to sell online
- Mobile-first users (85%+ traffic from mobile)

### Key Objectives
- Zero licensing cost (all open-source technologies)
- Support for local payment methods (bKash, Nagad, Rocket)
- Cash on Delivery (COD) optimization
- Low-bandwidth optimization for rural areas
- Multi-language support (Bengali + English)

---

## 2. TECHNOLOGY STACK (100% FREE & OPEN SOURCE)

### Backend
- **Runtime**: Node.js v20+ (LTS)
- **Framework**: Express.js v4.18+
- **Language**: JavaScript/TypeScript

### Database
- **Primary DB**: PostgreSQL v15+ (Relational data)
- **Why**: ACID compliance, complex queries, free, production-ready

### Cache Server
- **Redis** v7+ (Session management, product caching, rate limiting)
- **Why**: In-memory storage, pub/sub for real-time features

### Frontend
- **Framework**: Next.js 14+ (React-based, SSR/SSG)
- **Styling**: Tailwind CSS
- **State Management**: Zustand

### Additional Tools
- **Message Queue**: Bull (Redis-based)
- **Search Engine**: PostgreSQL Full-Text Search (initial), Meilisearch (optional later)
- **File Storage**: Local storage + Cloudflare R2 (free tier)
- **Email**: Nodemailer + Gmail SMTP (free tier)
- **SMS**: Local Bangladeshi SMS gateway APIs (SSL Wireless, GreenWeb)
- **Containerization**: Docker & Docker Compose
- **CI/CD**: GitHub Actions (free)
- **Monitoring**: Prometheus + Grafana (free)

---

## 3. SYSTEM ARCHITECTURE

```
┌─────────────────────────────────────────────────────────────┐
│                    CLIENT LAYER                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │   Web App    │  │  Mobile Web  │  │  PWA Support │       │
│  │  (Next.js)   │  │  (Responsive)│  │              │       │
│  └──────────────┘  └──────────────┘  └──────────────┘       │
└─────────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                    API GATEWAY                               │
│              (Express.js + Rate Limiting)                    │
└─────────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                  APPLICATION LAYER                           │
│  ┌──────────────────────────────────────────────────────┐   │
│  │                 Module System                         │   │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ │   │
│  │  │  Auth    │ │ Product  │ │  Order   │ │ Payment  │ │   │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘ │   │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ │   │
│  │  │  User    │ │  Cart    │ │ Shipping │ │ Reviews  │ │   │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘ │   │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ │   │
│  │  │ Coupon   │ │ Wishlist │ │  Chat    │ │ Analytics│ │   │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘ │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                   DATA LAYER                                 │
│  ┌──────────────┐         ┌──────────────┐                 │
│  │  PostgreSQL  │◄───────►│    Redis     │                 │
│  │  (Primary)   │         │   (Cache)    │                 │
│  └──────────────┘         └──────────────┘                 │
└─────────────────────────────────────────────────────────────┘
```

---

## 4. CORE MODULES

### 4.1 Authentication Module
**Functionality:**
- User registration (email, phone, social login)
- JWT-based authentication
- OTP verification for phone numbers (Bangladeshi format: +880)
- Password reset via email/SMS
- Role-based access control (Customer, Seller, Admin, Super Admin)
- Session management with Redis

**Files Structure:**
```
src/modules/auth/
├── controllers/
│   ├── auth.controller.js
│   └── otp.controller.js
├── services/
│   ├── auth.service.js
│   └── otp.service.js
├── routes/
│   └── auth.routes.js
├── middleware/
│   ├── auth.middleware.js
│   └── role.middleware.js
├── validators/
│   └── auth.validator.js
└── index.js
```

### 4.2 User Management Module
**Functionality:**
- Profile management
- Address book (multiple delivery addresses)
- Order history
- Wishlist
- Notification preferences
- KYC verification for sellers

### 4.3 Product Catalog Module
**Functionality:**
- Product CRUD operations
- Multi-level categories (Category → Subcategory → Brand)
- Product variants (size, color, etc.)
- Inventory management
- Product images (multiple, with compression)
- SEO-friendly URLs
- Product tags and attributes
- Bulk import/export (CSV/Excel)

### 4.4 Shopping Cart Module
**Functionality:**
- Add/remove/update cart items
- Persistent cart (Redis for guests, DB for logged-in users)
- Cart merging on login
- Stock validation
- Price calculation (base price, discounts, taxes)

### 4.5 Order Management Module
**Functionality:**
- Order placement
- Order status tracking (Pending → Confirmed → Processing → Shipped → Delivered)
- Order cancellation (with rules)
- Return/Refund requests
- Invoice generation (PDF)
- Order notifications (SMS, Email, Push)

### 4.6 Payment Module
**Functionality:**
- Multiple payment gateways integration
  - bKash (Personal & Merchant)
  - Nagad
  - Rocket
  - Credit/Debit Cards (SSLCommerz/ShurjoPay - free sandbox)
  - Cash on Delivery (COD)
  - Bank Transfer
- Payment webhook handling
- Refund processing
- Payment status synchronization

### 4.7 Shipping & Logistics Module
**Functionality:**
- Division/District/Upazila based shipping zones
- Integration with local couriers (Pathao Courier, RedX, Steadfast, Paperfly)
- Shipping cost calculation (weight, distance, zone)
- Tracking number management
- Delivery time estimation
- Pickup point selection

### 4.8 Review & Rating Module
**Functionality:**
- Product reviews (text, images, video)
- Star ratings (1-5)
- Verified purchase badges
- Review moderation
- Helpful vote system
- Seller response to reviews

### 4.9 Coupon & Discount Module
**Functionality:**
- Coupon code creation (percentage, fixed amount)
- Usage limits (per user, total)
- Time-based validity
- Category/Product specific coupons
- Flash sale management
- First-order discounts
- Referral bonuses

### 4.10 Search & Filter Module
**Functionality:**
- Full-text search (PostgreSQL)
- Autocomplete suggestions
- Advanced filters (price range, brand, rating, availability)
- Sort options (price, popularity, newest, rating)
- Search analytics
- Synonym support (Bengali + English)

### 4.11 Notification Module
**Functionality:**
- Email notifications (Nodemailer)
- SMS notifications (Bangladeshi SMS gateway)
- Push notifications (Firebase FCM - free)
- In-app notifications
- Notification templates
- Preference management

### 4.12 Chat & Support Module
**Functionality:**
- Customer ↔ Seller chat
- Customer ↔ Admin support
- Real-time messaging (Socket.io)
- Chat history
- File sharing in chat
- Automated chatbot for FAQs
- Ticket system for complaints

### 4.13 Analytics & Reporting Module
**Functionality:**
- Sales reports (daily, weekly, monthly)
- Product performance
- Customer behavior analytics
- Revenue tracking
- Conversion funnel
- Export reports (CSV, PDF)

### 4.14 Admin Dashboard Module
**Functionality:**
- User management
- Product approval workflow
- Order management
- Commission settings
- Banner/Slider management
- Content management (pages, blogs)
- System settings
- Audit logs

---

## 5. BANGLADESH-SPECIFIC FEATURES

### 5.1 Local Payment Integration
```javascript
// Supported Payment Methods
const paymentMethods = {
  bkash: {
    personal: true,
    merchant: true,
    sandbox: 'https://tokenized.sandbox.bkash.com',
    production: 'https://tokenized.pay.bkash.com'
  },
  nagad: {
    personal: true,
    merchant: true
  },
  rocket: {
    personal: true,
    merchant: false
  },
  cod: {
    enabled: true,
    maxAmount: 50000, // BDT limit for COD
    advancePayment: 100 // Minimum advance for high-value orders
  }
};
```

### 5.2 Geographic Coverage
- All 8 Divisions
- 64 Districts
- 495 Upazilas
- Union-level delivery tracking (future phase)

### 5.3 Language Support
- Bengali (বাংলা) - Primary
- English - Secondary
- Easy language toggle
- Transliteration support

### 5.4 Cultural Considerations
- Festival-specific campaigns (Eid, Pohela Boishakh, Durga Puja)
- Islamic calendar integration for special offers
- Halal product certification badges
- Regional product highlights

### 5.5 Rural Optimization
- Lite version for low-bandwidth areas
- Image compression (WebP format)
- Lazy loading
- Offline mode (PWA)
- USSD code ordering (future phase)
- Voice search in Bengali

---

## 6. UNIQUE SELLING POINTS (USPs)

### 6.1 "Gram-e-Shop" (Village Shopping)
- Enable rural customers to order through local agents
- Agent earns commission on orders
- Cash collection by agent
- Delivery to agent's location

### 6.2 "Adda Marketplace"
- Community-driven product recommendations
- Group buying for bulk discounts
- Neighborhood-based deals
- Social sharing rewards

### 6.3 "Smart COD"
- AI-based COD eligibility scoring
- Reduce failed deliveries
- Partial advance payment option
- COD insurance for sellers

### 6.4 "Price Match Guarantee"
- Automatic price comparison with competitors
- Instant discount if found cheaper
- Screenshot upload for manual verification

### 6.5 "Eco-Friendly Delivery"
- Carbon footprint calculator
- Eco-packaging option
- Bicycle delivery in cities
- Tree planting per order

### 6.6 "Women Entrepreneur Hub"
- Special category for women-owned businesses
- Reduced commission rates
- Free training resources
- Featured seller badges

### 6.7 "Flash Deal Timer"
- Countdown timers for limited offers
- Notification before deal ends
- Waitlist for sold-out flash deals

### 6.8 "Virtual Try-On" (Future)
- AR-based product visualization
- Clothing size recommendation AI
- Home decor placement preview

---

## 7. DATABASE SCHEMA

### PostgreSQL Tables

#### Users Table
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    phone VARCHAR(15) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE,
    password_hash VARCHAR(255),
    full_name VARCHAR(100) NOT NULL,
    role VARCHAR(20) DEFAULT 'customer', -- customer, seller, admin, super_admin
    is_verified BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    kyc_status VARCHAR(20) DEFAULT 'pending', -- pending, approved, rejected
    referral_code VARCHAR(10) UNIQUE,
    referred_by UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_phone ON users(phone);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
```

#### Addresses Table
```sql
CREATE TABLE addresses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    division VARCHAR(50) NOT NULL,
    district VARCHAR(50) NOT NULL,
    upazila VARCHAR(50) NOT NULL,
    union_area VARCHAR(100),
    road_no VARCHAR(50),
    house_no VARCHAR(50),
    landmark TEXT,
    postal_code VARCHAR(10),
    is_default BOOLEAN DEFAULT FALSE,
    address_type VARCHAR(20), -- home, office, other
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_addresses_user ON addresses(user_id);
CREATE INDEX idx_addresses_district ON addresses(district);
```

#### Categories Table
```sql
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name_bn VARCHAR(100) NOT NULL,
    name_en VARCHAR(100) NOT NULL,
    slug VARCHAR(150) UNIQUE NOT NULL,
    parent_id UUID REFERENCES categories(id),
    image_url VARCHAR(500),
    description_bn TEXT,
    description_en TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_categories_parent ON categories(parent_id);
CREATE INDEX idx_categories_slug ON categories(slug);
```

#### Products Table
```sql
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    seller_id UUID REFERENCES users(id),
    category_id UUID REFERENCES categories(id),
    brand_id UUID REFERENCES brands(id),
    name_bn VARCHAR(255) NOT NULL,
    name_en VARCHAR(255) NOT NULL,
    slug VARCHAR(300) UNIQUE NOT NULL,
    description_bn TEXT,
    description_en TEXT,
    base_price DECIMAL(10, 2) NOT NULL,
    discount_percentage DECIMAL(5, 2) DEFAULT 0,
    final_price DECIMAL(10, 2) NOT NULL,
    stock_quantity INTEGER DEFAULT 0,
    min_order_quantity INTEGER DEFAULT 1,
    sku VARCHAR(100) UNIQUE,
    barcode VARCHAR(100),
    weight_grams INTEGER,
    dimensions JSONB, -- {length, width, height}
    images JSONB, -- [{url, is_primary, alt_text}]
    variants JSONB, -- [{type, options}]
    tags TEXT[],
    is_featured BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    approval_status VARCHAR(20) DEFAULT 'pending', -- pending, approved, rejected
    view_count INTEGER DEFAULT 0,
    sales_count INTEGER DEFAULT 0,
    rating_avg DECIMAL(3, 2) DEFAULT 0,
    rating_count INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_seller ON products(seller_id);
CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_products_price ON products(final_price);
CREATE INDEX idx_products_active ON products(is_active);
CREATE INDEX idx_products_search ON products USING gin(to_tsvector('english', name_en || ' ' || description_en));
```

#### Orders Table
```sql
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_number VARCHAR(20) UNIQUE NOT NULL,
    user_id UUID REFERENCES users(id),
    seller_id UUID REFERENCES users(id),
    status VARCHAR(30) DEFAULT 'pending', -- pending, confirmed, processing, shipped, delivered, cancelled, returned
    payment_status VARCHAR(30) DEFAULT 'unpaid', -- unpaid, paid, partially_paid, refunded
    payment_method VARCHAR(30), -- bkash, nagad, rocket, card, cod, bank_transfer
    payment_transaction_id VARCHAR(100),
    subtotal DECIMAL(10, 2) NOT NULL,
    discount_amount DECIMAL(10, 2) DEFAULT 0,
    shipping_cost DECIMAL(10, 2) DEFAULT 0,
    tax_amount DECIMAL(10, 2) DEFAULT 0,
    total_amount DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'BDT',
    shipping_address JSONB NOT NULL,
    billing_address JSONB,
    coupon_code VARCHAR(50),
    notes TEXT,
    tracking_number VARCHAR(100),
    courier_name VARCHAR(100),
    estimated_delivery_date DATE,
    delivered_at TIMESTAMP,
    cancelled_at TIMESTAMP,
    cancellation_reason TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_orders_seller ON orders(seller_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_number ON orders(order_number);
CREATE INDEX idx_orders_created ON orders(created_at);
```

#### Order Items Table
```sql
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id),
    variant_data JSONB, -- selected variant details
    quantity INTEGER NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    discount_amount DECIMAL(10, 2) DEFAULT 0,
    subtotal DECIMAL(10, 2) NOT NULL,
    status VARCHAR(30) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_order_items_order ON order_items(order_id);
CREATE INDEX idx_order_items_product ON order_items(product_id);
```

#### Carts Table (Redis Alternative for Logged-in Users)
```sql
CREATE TABLE carts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    items JSONB DEFAULT '[]', -- [{product_id, variant_id, quantity, price}]
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_carts_user ON carts(user_id);
```

#### Reviews Table
```sql
CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id),
    order_id UUID REFERENCES orders(id),
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    title VARCHAR(200),
    comment TEXT,
    images JSONB, -- [{url, caption}]
    videos JSONB, -- [{url, thumbnail}]
    is_verified_purchase BOOLEAN DEFAULT FALSE,
    helpful_count INTEGER DEFAULT 0,
    seller_response TEXT,
    seller_response_at TIMESTAMP,
    is_approved BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_reviews_product ON reviews(product_id);
CREATE INDEX idx_reviews_user ON reviews(user_id);
CREATE INDEX idx_reviews_rating ON reviews(rating);
```

#### Coupons Table
```sql
CREATE TABLE coupons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(50) UNIQUE NOT NULL,
    type VARCHAR(20) NOT NULL, -- percentage, fixed
    value DECIMAL(10, 2) NOT NULL,
    min_purchase_amount DECIMAL(10, 2) DEFAULT 0,
    max_discount_amount DECIMAL(10, 2),
    usage_limit INTEGER,
    usage_count INTEGER DEFAULT 0,
    per_user_limit INTEGER DEFAULT 1,
    valid_from TIMESTAMP NOT NULL,
    valid_until TIMESTAMP NOT NULL,
    applicable_categories UUID[],
    applicable_products UUID[],
    applicable_users UUID[],
    is_active BOOLEAN DEFAULT TRUE,
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_coupons_code ON coupons(code);
CREATE INDEX idx_coupons_active ON coupons(is_active);
```

#### Transactions Table
```sql
CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID REFERENCES orders(id),
    user_id UUID REFERENCES users(id),
    payment_method VARCHAR(30) NOT NULL,
    payment_gateway VARCHAR(50),
    transaction_id VARCHAR(100) UNIQUE,
    amount DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'BDT',
    status VARCHAR(30) NOT NULL, -- pending, success, failed, refunded
    gateway_response JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_transactions_order ON transactions(order_id);
CREATE INDEX idx_transactions_user ON transactions(user_id);
CREATE INDEX idx_transactions_status ON transactions(status);
```

#### Chat Messages Table
```sql
CREATE TABLE chat_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID NOT NULL,
    sender_id UUID REFERENCES users(id),
    receiver_id UUID REFERENCES users(id),
    message TEXT NOT NULL,
    message_type VARCHAR(20) DEFAULT 'text', -- text, image, file
    media_url VARCHAR(500),
    is_read BOOLEAN DEFAULT FALSE,
    read_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_chat_conversation ON chat_messages(conversation_id);
CREATE INDEX idx_chat_sender ON chat_messages(sender_id);
CREATE INDEX idx_chat_receiver ON chat_messages(receiver_id);
```

#### Notifications Table
```sql
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(30), -- order, promotional, system, chat
    data JSONB,
    is_read BOOLEAN DEFAULT FALSE,
    read_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_read ON notifications(is_read);
```

#### Audit Logs Table
```sql
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(50),
    entity_id UUID,
    old_value JSONB,
    new_value JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_audit_user ON audit_logs(user_id);
CREATE INDEX idx_audit_action ON audit_logs(action);
CREATE INDEX idx_audit_entity ON audit_logs(entity_type, entity_id);
```

---

## 8. API DOCUMENTATION

### Base URL
```
Development: http://localhost:3000/api/v1
Production: https://api.yourdomain.com/api/v1
```

### Authentication Endpoints

#### POST /auth/register
```json
Request:
{
  "phone": "+8801712345678",
  "email": "user@example.com",
  "password": "SecurePass123!",
  "fullName": "John Doe",
  "referralCode": "ABC123"
}

Response:
{
  "success": true,
  "message": "Registration successful. OTP sent to your phone.",
  "data": {
    "userId": "uuid",
    "otpSent": true
  }
}
```

#### POST /auth/verify-otp
```json
Request:
{
  "phone": "+8801712345678",
  "otp": "123456"
}

Response:
{
  "success": true,
  "data": {
    "token": "jwt_token",
    "refreshToken": "refresh_token",
    "user": {...}
  }
}
```

#### POST /auth/login
```json
Request:
{
  "phone": "+8801712345678",
  "password": "SecurePass123!"
}

Response:
{
  "success": true,
  "data": {
    "token": "jwt_token",
    "refreshToken": "refresh_token",
    "user": {...}
  }
}
```

### Product Endpoints

#### GET /products
```
Query Parameters:
- page (default: 1)
- limit (default: 20)
- category (slug or id)
- brand (slug or id)
- minPrice
- maxPrice
- rating (min rating)
- sort (price_asc, price_desc, newest, popular, rating)
- search (keyword)
- tags (comma-separated)

Response:
{
  "success": true,
  "data": {
    "products": [...],
    "pagination": {
      "currentPage": 1,
      "totalPages": 50,
      "totalItems": 1000,
      "itemsPerPage": 20
    },
    "filters": {
      "categories": [...],
      "brands": [...],
      "priceRange": {"min": 100, "max": 50000},
      "ratings": [5, 4, 3, 2, 1]
    }
  }
}
```

#### GET /products/:slug
```
Response:
{
  "success": true,
  "data": {
    "product": {...},
    "variants": [...],
    "reviews": {
      "summary": {...},
      "items": [...]
    },
    "relatedProducts": [...]
  }
}
```

### Cart Endpoints

#### GET /cart
```
Headers: Authorization: Bearer <token>

Response:
{
  "success": true,
  "data": {
    "cartId": "uuid",
    "items": [
      {
        "productId": "uuid",
        "name": "Product Name",
        "variant": {...},
        "quantity": 2,
        "unitPrice": 500,
        "subtotal": 1000,
        "image": "url"
      }
    ],
    "summary": {
      "subtotal": 1000,
      "discount": 0,
      "total": 1000
    }
  }
}
```

#### POST /cart/items
```json
Request:
{
  "productId": "uuid",
  "variantId": "uuid",
  "quantity": 1
}
```

### Order Endpoints

#### POST /orders
```json
Request:
{
  "addressId": "uuid",
  "paymentMethod": "bkash",
  "couponCode": "SAVE10",
  "notes": "Please deliver after 5 PM"
}

Response:
{
  "success": true,
  "data": {
    "orderId": "uuid",
    "orderNumber": "ORD-2024-001234",
    "paymentUrl": "https://checkout.bkash.com/...",
    "totalAmount": 1500
  }
}
```

#### GET /orders/:orderNumber
```
Response:
{
  "success": true,
  "data": {
    "order": {...},
    "items": [...],
    "tracking": {
      "status": "shipped",
      "history": [
        {"status": "confirmed", "timestamp": "...", "location": "..."},
        {"status": "shipped", "timestamp": "...", "location": "..."}
      ]
    }
  }
}
```

### Payment Endpoints

#### POST /payments/bkash/initiate
```json
Request:
{
  "orderId": "uuid",
  "amount": 1500
}

Response:
{
  "success": true,
  "data": {
    "bkashURL": "https://checkout.bkash.com/...",
    "paymentID": "abc123"
  }
}
```

#### POST /payments/bkash/callback
```
Webhook endpoint for bKash payment confirmation
```

---

## 9. DEVELOPMENT GUIDELINES

### 9.1 Project Structure
```
ecommerce-bd/
├── src/
│   ├── config/
│   │   ├── database.js
│   │   ├── redis.js
│   │   ├── env.js
│   │   └── constants.js
│   ├── modules/
│   │   ├── auth/
│   │   ├── user/
│   │   ├── product/
│   │   ├── cart/
│   │   ├── order/
│   │   ├── payment/
│   │   ├── shipping/
│   │   ├── review/
│   │   ├── coupon/
│   │   ├── search/
│   │   ├── notification/
│   │   ├── chat/
│   │   ├── analytics/
│   │   └── admin/
│   ├── common/
│   │   ├── middleware/
│   │   ├── validators/
│   │   ├── utils/
│   │   └── helpers/
│   ├── services/
│   │   ├── email.service.js
│   │   ├── sms.service.js
│   │   ├── cache.service.js
│   │   └── queue.service.js
│   ├── app.js
│   └── server.js
├── tests/
├── docs/
├── docker/
├── .env.example
├── docker-compose.yml
├── package.json
└── README.md
```

### 9.2 Coding Standards

#### Module Pattern (for easy extensibility)
```javascript
// src/modules/product/index.js
const express = require('express');
const router = express.Router();

const productController = require('./controllers/product.controller');
const authMiddleware = require('../../common/middleware/auth.middleware');

// Public routes
router.get('/', productController.getAll);
router.get('/:slug', productController.getBySlug);

// Protected routes
router.post('/', authMiddleware, authMiddleware.isSeller, productController.create);
router.put('/:id', authMiddleware, authMiddleware.isSeller, productController.update);
router.delete('/:id', authMiddleware, authMiddleware.isSeller, productController.delete);

module.exports = router;
```

#### Service Layer Pattern
```javascript
// src/modules/product/services/product.service.js
const db = require('../../../config/database');
const cacheService = require('../../../services/cache.service');

class ProductService {
  async getAll(filters) {
    const cacheKey = `products:${JSON.stringify(filters)}`;
    
    // Try cache first
    const cached = await cacheService.get(cacheKey);
    if (cached) return JSON.parse(cached);
    
    // Query database
    const query = this.buildQuery(filters);
    const result = await db.query(query);
    
    // Cache result
    await cacheService.setex(cacheKey, 300, JSON.stringify(result));
    
    return result;
  }
  
  async create(productData, sellerId) {
    // Business logic here
    const product = await db.query('INSERT INTO products...');
    
    // Invalidate cache
    await cacheService.del('products:*');
    
    return product;
  }
  
  buildQuery(filters) {
    // Dynamic query builder
  }
}

module.exports = new ProductService();
```

### 9.3 Error Handling
```javascript
// src/common/middleware/error.middleware.js
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true;
    
    Error.captureStackTrace(this, this.constructor);
  }
}

const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';
  
  res.status(err.statusCode).json({
    success: false,
    message: err.message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

module.exports = { AppError, errorHandler };
```

### 9.4 Validation
```javascript
// src/common/validators/product.validator.js
const Joi = require('joi');

const productSchema = Joi.object({
  name_bn: Joi.string().required(),
  name_en: Joi.string().required(),
  category_id: Joi.string().uuid().required(),
  base_price: Joi.number().positive().required(),
  discount_percentage: Joi.number().min(0).max(100),
  stock_quantity: Joi.number().integer().min(0),
  description_bn: Joi.string(),
  description_en: Joi.string(),
  images: Joi.array().items(
    Joi.object({
      url: Joi.string().uri().required(),
      is_primary: Joi.boolean()
    })
  )
});

module.exports = { productSchema };
```

### 9.5 Adding New Modules (Step-by-Step)

To add a new module (e.g., "Wishlist"):

1. **Create module folder structure:**
```bash
mkdir -p src/modules/wishlist/{controllers,services,routes,validators}
```

2. **Create controller:**
```javascript
// src/modules/wishlist/controllers/wishlist.controller.js
const wishlistService = require('../services/wishlist.service');

exports.addToWishlist = async (req, res, next) => {
  try {
    const { productId } = req.body;
    const userId = req.user.id;
    
    const result = await wishlistService.addItem(userId, productId);
    
    res.status(201).json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
};
```

3. **Create service:**
```javascript
// src/modules/wishlist/services/wishlist.service.js
const db = require('../../../config/database');

class WishlistService {
  async addItem(userId, productId) {
    // Check if already exists
    const existing = await db.query(
      'SELECT * FROM wishlists WHERE user_id = $1 AND product_id = $2',
      [userId, productId]
    );
    
    if (existing.rows.length > 0) {
      throw new AppError('Product already in wishlist', 400);
    }
    
    const result = await db.query(
      'INSERT INTO wishlists (user_id, product_id) VALUES ($1, $2) RETURNING *',
      [userId, productId]
    );
    
    return result.rows[0];
  }
}

module.exports = new WishlistService();
```

4. **Create routes:**
```javascript
// src/modules/wishlist/routes/wishlist.routes.js
const express = require('express');
const router = express.Router();
const wishlistController = require('../controllers/wishlist.controller');
const authMiddleware = require('../../../common/middleware/auth.middleware');

router.use(authMiddleware); // All routes require authentication

router.post('/', wishlistController.addToWishlist);
router.get('/', wishlistController.getWishlist);
router.delete('/:productId', wishlistController.removeFromWishlist);

module.exports = router;
```

5. **Register module in main app:**
```javascript
// src/app.js
const wishlistRoutes = require('./modules/wishlist/routes/wishlist.routes');

app.use('/api/v1/wishlist', wishlistRoutes);
```

6. **Create database migration:**
```sql
-- migrations/create_wishlists_table.sql
CREATE TABLE wishlists (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, product_id)
);

CREATE INDEX idx_wishlists_user ON wishlists(user_id);
CREATE INDEX idx_wishlists_product ON wishlists(product_id);
```

---

## 10. AI PROMPTS FOR DEVELOPMENT

Use these prompts with AI coding assistants (GitHub Copilot, Cursor, Claude, etc.) to generate code quickly.

### Phase 1: Project Setup

#### Prompt 1.1: Initialize Project Structure
```
Create a complete Node.js + Express.js project structure for an e-commerce platform targeting Bangladesh. 

Requirements:
- Use ES6+ JavaScript
- Implement modular architecture with separate folders for each module (auth, product, order, cart, payment, user, etc.)
- Include configuration files for PostgreSQL database connection
- Include configuration for Redis cache
- Set up environment variable handling with dotenv
- Create a basic Express server with error handling middleware
- Include Docker and docker-compose.yml for containerization
- Add .env.example with all required variables
- Include package.json with necessary dependencies (express, pg, redis, joi, jsonwebtoken, bcryptjs, cors, helmet, morgan, etc.)
- Create a README.md with setup instructions

Output all files with their complete content.
```

#### Prompt 1.2: Database Connection Setup
```
Create a PostgreSQL database connection module using the 'pg' library with connection pooling.

Requirements:
- Create a config/database.js file
- Implement connection pool with max 20 connections
- Add retry logic for connection failures
- Include database initialization script that creates all tables (users, addresses, categories, products, orders, order_items, reviews, coupons, transactions, chat_messages, notifications, audit_logs)
- Use the exact schema provided in the documentation
- Add migration runner function
- Include seed data function for initial categories (Electronics, Fashion, Home & Living, Beauty, Sports, Books, etc. with Bengali translations)

Output complete code with comments.
```

#### Prompt 1.3: Redis Cache Setup
```
Create a Redis cache service module for session management and data caching.

Requirements:
- Create a config/redis.js for Redis connection
- Create a services/cache.service.js with methods:
  * get(key)
  * set(key, value, ttl)
  * del(key)
  * delPattern(pattern)
  * increment(key)
  * decrement(key)
- Implement connection retry logic
- Add error handling
- Include utility functions for cache key generation
- Add rate limiting implementation using Redis

Output complete code with examples.
```

### Phase 2: Authentication Module

#### Prompt 2.1: Auth Module - Registration
```
Create a complete user registration system for a Bangladeshi e-commerce platform.

Requirements:
- Create src/modules/auth/controllers/auth.controller.js
- Create src/modules/auth/services/auth.service.js
- Create src/modules/auth/validators/auth.validator.js
- Create src/modules/auth/routes/auth.routes.js

Features:
- Phone number validation for Bangladeshi format (+880XXXXXXXXXX)
- Email validation
- Password strength validation (min 8 chars, 1 uppercase, 1 number, 1 special char)
- Hash password using bcryptjs
- Generate unique referral code
- Send OTP via SMS (use placeholder for SMS service)
- Store user in PostgreSQL 'users' table
- Return JWT token after OTP verification
- Handle duplicate phone/email errors

Include complete error handling and input validation using Joi.
Output all files with full implementation.
```

#### Prompt 2.2: Auth Module - OTP System
```
Create an OTP (One-Time Password) verification system for phone number verification.

Requirements:
- Create OTP generation function (6-digit numeric)
- Store OTP in Redis with 5-minute expiry
- Create OTP verification endpoint
- Implement OTP resend functionality (max 3 times per hour)
- Integrate with Bangladeshi SMS gateway (use SSL Wireless API as example)
- Create src/modules/auth/services/otp.service.js
- Add rate limiting to prevent abuse

Include complete code with SMS service integration template.
```

#### Prompt 2.3: JWT Authentication Middleware
```
Create JWT-based authentication middleware for protecting routes.

Requirements:
- Create src/common/middleware/auth.middleware.js
- Implement token verification using jsonwebtoken
- Extract user info from token and attach to req.user
- Create role-based authorization middleware (isCustomer, isSeller, isAdmin, isSuperAdmin)
- Handle token expiration and refresh token logic
- Add blacklist for logout functionality (store in Redis)
- Include error handling for invalid/expired tokens

Output complete middleware code with usage examples.
```

### Phase 3: Product Module

#### Prompt 3.1: Product CRUD Operations
```
Create a complete product management module for sellers.

Requirements:
- Create src/modules/product/controllers/product.controller.js
- Create src/modules/product/services/product.service.js
- Create src/modules/product/validators/product.validator.js
- Create src/modules/product/routes/product.routes.js

Features:
- Create product (with multi-language support: Bengali & English)
- Update product (only owner can update)
- Delete product (soft delete)
- Get all products with pagination, filtering, sorting
- Get single product by slug
- Get products by seller
- Get products by category
- Image upload handling (multiple images, mark primary)
- Product variants support (size, color, etc.)
- Automatic final price calculation (base price - discount)
- Stock management
- SEO-friendly slug generation
- Admin approval workflow

Include complete validation, error handling, and Redis caching for product lists.
Output all files with full implementation.
```

#### Prompt 3.2: Product Search & Filter
```
Create an advanced product search and filtering system using PostgreSQL full-text search.

Requirements:
- Implement full-text search on product name and description (both Bengali and English)
- Create dynamic filter builder for:
  * Price range (min, max)
  * Category (multi-select)
  * Brand
  * Rating (minimum rating filter)
  * Availability (in stock only)
  * Tags
- Implement sorting options:
  * Price: low to high
  * Price: high to low
  * Newest first
  * Popularity (sales count)
  * Average rating
- Create autocomplete/suggestion API
- Cache search results in Redis for 5 minutes
- Track search analytics

Output complete service implementation with query builder.
```

### Phase 4: Cart & Order Module

#### Prompt 4.1: Shopping Cart System
```
Create a shopping cart management system.

Requirements:
- Create src/modules/cart/controllers/cart.controller.js
- Create src/modules/cart/services/cart.service.js
- Create src/modules/cart/routes/cart.routes.js

Features:
- Add item to cart (with variant selection)
- Update item quantity
- Remove item from cart
- Get cart with calculated totals
- Merge guest cart with user cart on login
- Validate stock availability
- Apply coupon codes to cart
- Calculate shipping cost estimate
- Store cart in Redis for guests, PostgreSQL for logged-in users
- Auto-remove out-of-stock items
- Cart expiry (7 days for guests)

Include complete implementation with error handling.
```

#### Prompt 4.2: Order Placement & Management
```
Create a complete order management system.

Requirements:
- Create src/modules/order/controllers/order.controller.js
- Create src/modules/order/services/order.service.js
- Create src/modules/order/validators/order.validator.js
- Create src/modules/order/routes/order.routes.js

Features:
- Place order from cart
- Generate unique order number (format: ORD-YYYY-NNNNNN)
- Calculate final price (subtotal - discount + shipping + tax)
- Save shipping address snapshot
- Handle different payment methods
- Create order items
- Reduce product stock
- Send order confirmation (email + SMS)
- Order status tracking
- Order cancellation (with business rules)
- Return/refund request initiation
- Invoice generation (PDF)
- Get order history for user
- Get orders for seller (dashboard)
- Admin order management

Include transaction handling for data consistency.
Output all files with complete implementation.
```

### Phase 5: Payment Integration

#### Prompt 5.1: bKash Payment Integration
```
Create bKash payment gateway integration for Bangladeshi e-commerce.

Requirements:
- Create src/modules/payment/services/bkash.service.js
- Create src/modules/payment/controllers/payment.controller.js
- Create src/modules/payment/routes/payment.routes.js

Features:
- Implement bKash Tokenized Checkout flow:
  * Grant Token (authentication)
  * Create Payment
  * Execute Payment
  * Query Payment
  * Refund Payment
- Handle both sandbox and production environments
- Create webhook endpoint for payment callbacks
- Store transaction details in 'transactions' table
- Update order payment status
- Handle payment failures gracefully
- Implement retry logic for failed payments
- Add payment status check endpoint

Include environment variables for bKash credentials.
Provide complete code with error handling and logging.
```

#### Prompt 5.2: Multiple Payment Methods
```
Create a unified payment service that supports multiple Bangladeshi payment methods.

Requirements:
- Create src/modules/payment/services/payment.service.js
- Support:
  * bKash (Merchant & Personal)
  * Nagad
  * Rocket (DBBL)
  * Credit/Debit Card (via SSLCommerz)
  * Cash on Delivery (COD)
  * Bank Transfer
- Implement strategy pattern for different payment methods
- Create payment initialization endpoint
- Create payment callback/webhook handlers for each method
- Implement COD validation (max amount limit, advance payment for high-value orders)
- Create transaction history endpoint
- Implement refund processing

Output complete service with all payment method implementations.
```

### Phase 6: Shipping & Logistics

#### Prompt 6.1: Bangladesh Shipping Zones
```
Create a shipping zone and cost calculation system for Bangladesh.

Requirements:
- Create src/modules/shipping/services/shipping.service.js
- Create database seed for:
  * 8 Divisions
  * 64 Districts
  * 495 Upazilas
- Implement shipping cost calculation based on:
  * Division/District/Upazila
  * Product weight
  * Order value
  * Shipping method (standard, express)
- Create shipping zone configuration (admin can set rates)
- Integrate with local courier APIs (Pathao, RedX, Steadfast - use placeholders)
- Generate tracking numbers
- Estimate delivery time
- Create pickup point selection feature

Output complete implementation with seed data for all divisions and districts.
```

### Phase 7: Review & Rating System

#### Prompt 7.1: Product Reviews
```
Create a product review and rating system.

Requirements:
- Create src/modules/review/controllers/review.controller.js
- Create src/modules/review/services/review.service.js
- Create src/modules/review/validators/review.validator.js
- Create src/modules/review/routes/review.routes.js

Features:
- Submit product review (only verified purchasers)
- Star rating (1-5)
- Review title and comment
- Upload images/videos with review
- Mark review as helpful
- Seller response to reviews
- Review moderation (admin approval)
- Calculate average rating for products
- Display review summary (rating distribution)
- Prevent duplicate reviews per order
- Report inappropriate reviews

Include complete implementation with image upload handling.
```

### Phase 8: Coupon & Discount System

#### Prompt 8.1: Coupon Management
```
Create a coupon and discount management system.

Requirements:
- Create src/modules/coupon/controllers/coupon.controller.js
- Create src/modules/coupon/services/coupon.service.js
- Create src/modules/coupon/validators/coupon.validator.js
- Create src/modules/coupon/routes/coupon.routes.js

Features:
- Create coupon codes (admin only)
- Coupon types: percentage, fixed amount
- Set minimum purchase amount
- Set maximum discount cap
- Usage limits (total and per user)
- Date range validity
- Applicable to specific categories/products/users
- Auto-apply best coupon feature
- Validate coupon at checkout
- Track coupon usage
- Generate referral codes for users
- First-order discount automation

Output complete implementation with validation logic.
```

### Phase 9: Notification System

#### Prompt 9.1: Multi-Channel Notifications
```
Create a notification system supporting email, SMS, and push notifications.

Requirements:
- Create src/services/email.service.js (using Nodemailer)
- Create src/services/sms.service.js (using SSL Wireless API)
- Create src/services/push.service.js (using Firebase FCM)
- Create src/modules/notification/controllers/notification.controller.js
- Create src/modules/notification/services/notification.service.js

Features:
- Email templates for:
  * Order confirmation
  * Shipping update
  * Delivery confirmation
  * Password reset
  * Welcome email
- SMS templates for:
  * OTP
  * Order updates
  * Delivery alerts
- Push notification setup
- In-app notification storage
- Notification preferences (user can choose channels)
- Batch notification sending
- Notification scheduling

Include template examples for all notification types.
```

### Phase 10: Chat System

#### Prompt 10.1: Real-time Chat
```
Create a real-time chat system for customer-seller communication.

Requirements:
- Install Socket.io
- Create src/modules/chat/controllers/chat.controller.js
- Create src/modules/chat/services/chat.service.js
- Create src/modules/chat/routes/chat.routes.js
- Create src/socket/socket.handler.js

Features:
- Real-time messaging using Socket.io
- Create conversations between users
- Send/receive messages
- Message history retrieval
- Unread message count
- Online/offline status
- Typing indicators
- File/image sharing in chat
- Block user functionality
- Chat notifications
- Store messages in PostgreSQL
- Emit events for new messages

Include complete Socket.io setup and event handlers.
```

### Phase 11: Admin Dashboard

#### Prompt 11.1: Admin Panel APIs
```
Create admin dashboard APIs for managing the e-commerce platform.

Requirements:
- Create src/modules/admin/controllers/admin.controller.js
- Create src/modules/admin/services/admin.service.js
- Create src/modules/admin/routes/admin.routes.js

Features:
- Dashboard statistics (sales, orders, users, products)
- User management (view, block, verify sellers)
- Product approval workflow
- Order management (update status, assign courier)
- Category management
- Banner/slider management
- Coupon management
- Review moderation
- Commission settings
- System configuration
- Audit log viewing
- Report generation (sales, revenue, top products)

Include role-based access control (only admin/super_admin).
Output complete implementation.
```

### Phase 12: Analytics & Reporting

#### Prompt 12.1: Analytics Service
```
Create an analytics and reporting service.

Requirements:
- Create src/modules/analytics/services/analytics.service.js
- Create src/modules/analytics/controllers/analytics.controller.js

Features:
- Sales analytics (daily, weekly, monthly, yearly)
- Revenue tracking
- Top-selling products
- Customer acquisition metrics
- Conversion funnel analysis
- Cart abandonment rate
- Average order value
- Customer lifetime value
- Geographic sales distribution
- Payment method distribution
- Export reports to CSV/PDF
- Real-time dashboard data

Implement efficient SQL queries with proper indexing.
Include caching for heavy queries.
```

### Phase 13: Testing

#### Prompt 13.1: Unit & Integration Tests
```
Create comprehensive test suites for the e-commerce platform.

Requirements:
- Set up Jest testing framework
- Create tests for:
  * Authentication module (register, login, OTP)
  * Product module (CRUD operations)
  * Cart module (add, update, remove)
  * Order module (place order, status update)
  * Payment module (mock payment gateway)
- Create integration tests for critical workflows:
  * Complete purchase flow
  * User registration to first order
  * Seller product listing to sale
- Mock external services (SMS, email, payment gateways)
- Achieve minimum 80% code coverage
- Create test fixtures and factories

Output test files with complete test cases.
```

### Phase 14: Deployment

#### Prompt 14.1: Docker Configuration
```
Create Docker configuration for the e-commerce platform.

Requirements:
- Create Dockerfile for Node.js application
- Create docker-compose.yml with services:
  * app (Node.js)
  * postgres (PostgreSQL)
  * redis (Redis)
  * nginx (reverse proxy - optional)
- Create .env.docker for environment variables
- Add health checks for all services
- Configure persistent volumes for database
- Add startup scripts
- Include development and production configurations
- Create deployment documentation

Output all Docker-related files with complete configuration.
```

#### Prompt 14.2: Production Deployment Guide
```
Create a comprehensive deployment guide for production.

Requirements:
- Document server requirements (Ubuntu 22.04 LTS)
- Step-by-step installation:
  * Node.js installation
  * PostgreSQL setup and optimization
  * Redis setup
  * Nginx configuration as reverse proxy
  * SSL certificate setup (Let's Encrypt)
  * PM2 process manager setup
  * Environment variable configuration
- Security hardening:
  * Firewall configuration (UFW)
  * SSH key authentication
  * Database security
  * Rate limiting
- Backup strategy:
  * Database backup scripts
  * Automated daily backups
  * Backup restoration procedure
- Monitoring setup:
  * Application logs
  * Error tracking
  * Performance monitoring
- CI/CD pipeline using GitHub Actions

Output complete deployment documentation.
```

### Phase 15: Bangladesh-Specific Features

#### Prompt 15.1: Gram-e-Shop (Village Agent System)
```
Create a "Gram-e-Shop" feature for rural customers to order through local agents.

Requirements:
- Create src/modules/agent/controllers/agent.controller.js
- Create src/modules/agent/services/agent.service.js
- Create database tables:
  * agents (agent details, commission rates, service areas)
  * agent_orders (orders placed through agents)
  * agent_commissions (commission tracking)

Features:
- Agent registration and verification
- Agent dashboard
- Place order on behalf of customer
- Cash collection by agent
- Commission calculation and tracking
- Service area management (Union/Upazila level)
- Agent performance analytics
- Payout requests and processing
- SMS notifications to customers via agent

Output complete implementation with database schema.
```

#### Prompt 15.2: Bengali Language Support
```
Implement full Bengali language support throughout the application.

Requirements:
- Create localization system (i18n)
- Create language files:
  * locales/bn.json (Bengali)
  * locales/en.json (English)
- Translate all:
  * UI labels
  * Email templates
  * SMS templates
  * Error messages
  * Product categories
  * System notifications
- Implement language detection from browser
- Language toggle in API (Accept-Language header)
- Store user language preference
- Bengali date formatting
- Bengali number formatting

Output complete i18n implementation with all translations.
```

### Phase 16: Performance Optimization

#### Prompt 16.1: Caching Strategy
```
Implement a comprehensive caching strategy using Redis.

Requirements:
- Create caching layer for:
  * Product lists (with filter combinations)
  * Product details
  * Category trees
  * User sessions
  * Shopping carts
  * Frequently accessed configs
- Implement cache invalidation strategies:
  * Time-based expiry
  * Event-based invalidation (on product update, delete cache)
  * Pattern-based deletion
- Implement cache warming on deployment
- Add cache hit/miss metrics
- Create cache management admin endpoints
- Implement distributed locking for cache updates

Output complete caching implementation with examples.
```

#### Prompt 16.2: Database Optimization
```
Optimize PostgreSQL database for e-commerce workload.

Requirements:
- Create database indexes for all frequently queried columns
- Implement query optimization:
  * Use prepared statements
  * Avoid N+1 queries
  * Use JOINs efficiently
  * Implement pagination properly
- Create materialized views for:
  * Product statistics
  * Sales reports
  * Top products
- Implement database connection pooling optimization
- Create slow query logging
- Add database maintenance scripts (VACUUM, ANALYZE)
- Implement read replicas for scaling (configuration)

Output SQL scripts and optimization guidelines.
```

### Phase 17: Security

#### Prompt 17.1: Security Implementation
```
Implement comprehensive security measures for the e-commerce platform.

Requirements:
- Input validation and sanitization (Joi + validator.js)
- SQL injection prevention (parameterized queries)
- XSS prevention (helmet.js, output encoding)
- CSRF protection
- Rate limiting (express-rate-limit with Redis)
- Brute force protection on login
- Password policy enforcement
- Secure session management
- API key rotation for payment gateways
- HTTPS enforcement
- Security headers (CSP, HSTS, etc.)
- Audit logging for sensitive operations
- Data encryption at rest (sensitive fields)
- Regular security dependency updates

Output complete security implementation with all middleware.
```

---

## DEPLOYMENT CHECKLIST

### Pre-Launch
- [ ] All modules implemented and tested
- [ ] Database migrations executed
- [ ] Seed data loaded (categories, districts, etc.)
- [ ] Payment gateway credentials configured
- [ ] SMS gateway integrated
- [ ] Email templates tested
- [ ] SSL certificate installed
- [ ] Domain configured
- [ ] CDN setup for static assets
- [ ] Backup system configured
- [ ] Monitoring tools set up
- [ ] Load testing completed
- [ ] Security audit done
- [ ] Mobile responsiveness tested
- [ ] Cross-browser testing completed
- [ ] Bengali language fully functional
- [ ] Admin dashboard ready
- [ ] Documentation complete

### Post-Launch
- [ ] Monitor error logs
- [ ] Track performance metrics
- [ ] Gather user feedback
- [ ] Plan feature iterations
- [ ] Marketing campaign launch
- [ ] Seller onboarding
- [ ] Customer support setup

---

## COST BREAKDOWN (MONTHLY)

| Service | Free Tier | Paid (Scale) |
|---------|-----------|--------------|
| Hosting (VPS) | - | $5-10 (DigitalOcean/Linode) |
| Database | Self-hosted | Included in VPS |
| Redis | Self-hosted | Included in VPS |
| Domain | - | $10-15/year |
| SSL Certificate | Free (Let's Encrypt) | Free |
| Email | Gmail SMTP (free tier) | $10/month (SendGrid) |
| SMS | Pay-per-use (~$0.01/SMS) | Variable |
| Payment Gateway | Transaction fees only | 2-3% per transaction |
| CDN | Cloudflare (free) | Free |
| Monitoring | Self-hosted | Free |
| **Total Fixed Cost** | **~$0** | **~$15-25/month** |

---

## SUPPORT & MAINTENANCE

### Weekly Tasks
- Review error logs
- Check database performance
- Monitor cache hit rates
- Review security updates

### Monthly Tasks
- Database backup verification
- Performance optimization
- Feature usage analysis
- Security audit
- Dependency updates

### Quarterly Tasks
- Major version upgrades
- Architecture review
- Capacity planning
- Disaster recovery drill

---

## CONTRIBUTION GUIDELINES

### How to Add New Features
1. Create feature branch from develop
2. Follow module pattern
3. Write tests (minimum 80% coverage)
4. Update documentation
5. Create pull request
6. Code review by lead
7. Merge to develop
8. Deploy to staging
9. QA testing
10. Deploy to production

### Code Review Checklist
- [ ] Follows coding standards
- [ ] Includes tests
- [ ] No security vulnerabilities
- [ ] Proper error handling
- [ ] Documentation updated
- [ ] No hardcoded values
- [ ] Environment variables used
- [ ] Logging implemented
- [ ] Performance considered

---

## CONTACT & SUPPORT

For questions or issues:
- Technical Lead: [Your Contact]
- GitHub Repository: [Repo URL]
- Documentation: [Docs URL]
- Issue Tracker: [Issues URL]

---

**Document Version:** 1.0  
**Last Updated:** 2024  
**Prepared By:** Lead Software Designer  
**Company:** [Your Company Name]

---

*This document is living and should be updated as the project evolves.*
