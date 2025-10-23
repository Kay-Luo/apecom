# Vannak E-commerce Platform

A powerful, Shopify-like e-commerce platform built with Next.js 16, TypeScript, and Prisma. Vannak E-commerce enables businesses to create multi-vendor marketplaces with comprehensive admin controls.

## Features

### Phase 1 (Completed)

#### Website Portfolio
- Modern, responsive landing page
- Feature showcase with 6 key platform features
- Statistics section displaying platform metrics
- Call-to-action sections for user registration
- Professional navigation with authentication links

#### Admin Dashboard
- **Dashboard Overview**: Real-time analytics and key metrics
  - Total users, merchants, products, and orders
  - Revenue tracking
  - Pending orders monitoring
  - Recent activity feeds

- **User Management**: Complete user administration
  - View all users with role-based filtering
  - User status management (Active/Inactive)
  - Role assignment (Admin, Merchant, Customer)
  - User creation and editing capabilities

- **Merchant Management**: Comprehensive merchant oversight
  - View all registered merchants
  - Monitor merchant performance (products, revenue)
  - Merchant status control
  - Store information management

- **Product Management**: Platform-wide product catalog
  - View all products across all merchants
  - Inventory tracking and stock management
  - Product status monitoring
  - Price and availability oversight

- **Order Management**: Complete order processing system
  - Order status tracking (Pending, Processing, Shipped, Delivered, Cancelled)
  - Customer order history
  - Order details and item management
  - Status update capabilities

- **Settings Panel**: Platform configuration
  - General platform settings
  - Commission rate configuration
  - Email notification controls
  - Security settings (2FA, session timeout)

#### Authentication System
- User registration with role selection
- Secure login with password hashing (bcrypt)
- Session-based authentication with HTTP-only cookies
- Role-based access control
- Logout functionality

### Phase 2 (Planned)

#### Merchant Admin Interface
- Dedicated merchant dashboard
- Personal product management
- Order fulfillment system
- Sales analytics
- Store customization

#### Merchant Storefront
- Individual merchant storefronts
- Custom URLs per merchant
- Product catalog display
- Shopping cart functionality
- Checkout process
- Customer order tracking

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Styling**: Tailwind CSS
- **Authentication**: Custom (bcrypt, HTTP-only cookies)
- **Validation**: Zod
- **Forms**: React Hook Form
- **Icons**: Heroicons (inline SVG)

## Project Structure

```
vannak-ecommerce/
├── app/                        # Next.js App Router
│   ├── admin/                  # Admin dashboard
│   │   ├── layout.tsx         # Admin layout with sidebar
│   │   ├── page.tsx           # Dashboard home
│   │   ├── users/             # User management
│   │   ├── merchants/         # Merchant management
│   │   ├── products/          # Product management
│   │   ├── orders/            # Order management
│   │   └── settings/          # Settings panel
│   ├── login/                 # Login page
│   ├── register/              # Registration page
│   ├── api/                   # API routes
│   │   └── auth/              # Authentication endpoints
│   └── page.tsx               # Landing page
├── components/                 # React components
│   ├── ui/                    # Reusable UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── input.tsx
│   ├── layout/                # Layout components
│   │   └── navbar.tsx
│   └── admin/                 # Admin-specific components
│       └── sidebar.tsx
├── lib/                       # Utilities
│   ├── db.ts                  # Prisma client
│   ├── auth.ts                # Authentication helpers
│   └── validations/           # Zod schemas
│       ├── auth.ts
│       └── product.ts
├── prisma/                    # Database
│   └── schema.prisma          # Database schema
└── public/                    # Static assets
```

## Database Schema

### Models

- **User**: Platform users (admins, merchants, customers)
- **Merchant**: Merchant store information
- **Category**: Product categories
- **Product**: Product catalog
- **Order**: Customer orders
- **OrderItem**: Individual order items

### Key Relationships

- User → Merchant (one-to-one)
- Merchant → Products (one-to-many)
- Category → Products (one-to-many)
- User → Orders (one-to-many)
- Order → OrderItems (one-to-many)
- Product → OrderItems (one-to-many)

## Installation

### Prerequisites

- Node.js 18+
- PostgreSQL database
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd apecom
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**

   Copy `.env.example` to `.env` and update the values:
   ```bash
   cp .env.example .env
   ```

   Update the following variables:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/vannak_ecommerce"
   NEXTAUTH_SECRET="your-secret-key-change-this"
   NEXTAUTH_URL="http://localhost:3000"
   ```

4. **Set up the database**
   ```bash
   # Generate Prisma Client
   npx prisma generate

   # Run migrations
   npx prisma migrate dev --name init

   # (Optional) Seed the database
   npx prisma db seed
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Access the application**
   - Main site: http://localhost:3000
   - Admin dashboard: http://localhost:3000/admin
   - Login: http://localhost:3000/login

## Usage

### Creating an Admin Account

1. Navigate to `/register`
2. Fill in the registration form
3. Select "Customer" role (you can manually update to "ADMIN" in the database)
4. Complete registration
5. Login with your credentials

### Accessing the Admin Dashboard

1. Login with an admin account
2. You'll be redirected to `/admin`
3. Navigate through the sidebar to access different sections

## Development Roadmap

### Phase 1 (Completed)
- [x] Website portfolio/landing page
- [x] Admin dashboard with full functionality
- [x] User management
- [x] Merchant management
- [x] Product management
- [x] Order management
- [x] Settings and configuration

### Phase 2 (Upcoming)
- [ ] Merchant admin interface
- [ ] Merchant-specific product management
- [ ] Merchant order fulfillment
- [ ] Merchant analytics
- [ ] Merchant storefront system
- [ ] Shopping cart functionality
- [ ] Checkout process
- [ ] Payment integration
- [ ] Customer order tracking

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Future Endpoints (Phase 2)
- Products CRUD
- Orders CRUD
- Merchants CRUD
- Categories CRUD

## Security

- Passwords are hashed using bcrypt
- HTTP-only cookies for session management
- Role-based access control (RBAC)
- Input validation using Zod
- SQL injection protection via Prisma

## Contributing

This is a private project. For questions or suggestions, please contact the development team.

## License

Private and Proprietary

## Support

For support, email support@vannak.com

---

**Built with Next.js 16 and TypeScript**
