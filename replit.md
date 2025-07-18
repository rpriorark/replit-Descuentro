# FoodWaste Reduction Platform

## Overview

This is a full-stack web application designed to reduce food waste by connecting suppliers with consumers through discounted products approaching expiration. The platform facilitates a marketplace where suppliers can list products with discounts, and users can discover nearby deals, set up alerts, and track their savings.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

The application follows a modern full-stack architecture with a clear separation between frontend and backend concerns, organized in a monorepo structure with shared type definitions.

### Frontend Architecture
- **Framework**: React with TypeScript
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state management
- **UI Framework**: Tailwind CSS with shadcn/ui components
- **Build Tool**: Vite for development and bundling

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Database**: PostgreSQL with Drizzle ORM
- **Cloud Database**: Neon Database (serverless PostgreSQL)
- **API Design**: RESTful APIs with JSON responses
- **Development**: TypeScript with ES modules

## Key Components

### Database Layer
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema**: Centralized schema definitions in `shared/schema.ts`
- **Migrations**: Automated migrations using Drizzle Kit
- **Connection**: Neon Database serverless connection with connection pooling

### Core Entities
1. **Users**: Authentication and user profiles with role-based access (user, supplier, admin)
2. **Suppliers**: Business information and location data with coordinate mapping
3. **Products**: Inventory management with pricing, discounts, and expiration tracking
4. **Alerts**: User-defined notifications for product categories and discount thresholds
5. **Purchases**: Transaction history and savings tracking
6. **Notifications**: Real-time user communications
7. **Campaigns**: Marketing campaigns for suppliers

### Authentication & Authorization
- Simple email/password authentication
- Role-based access control (user, supplier, admin)
- Session-based authentication with secure cookies

### User Interface
- **Component Library**: shadcn/ui with Radix UI primitives
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Dark Mode**: Built-in theme switching capability
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React icon library

## Data Flow

1. **User Registration/Login**: Users authenticate and receive role-based access
2. **Product Listing**: Suppliers add products with discount information and expiration dates
3. **Discovery**: Users browse products by location, category, or discount percentage
4. **Alert System**: Users create alerts for specific products or discount thresholds
5. **Purchase Tracking**: System records purchases and calculates savings
6. **Analytics**: Platform generates insights for users, suppliers, and administrators

## External Dependencies

### Database
- **Neon Database**: Serverless PostgreSQL for production
- **Connection Pooling**: Built-in connection management for scalability

### UI & Styling
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: Pre-built accessible components
- **Radix UI**: Headless UI primitives for accessibility

### Development Tools
- **TypeScript**: Type safety across the entire stack
- **Vite**: Fast development server and build tool
- **Drizzle Kit**: Database migration and introspection tools

### Libraries
- **TanStack Query**: Server state management and caching
- **Wouter**: Lightweight client-side routing
- **Recharts**: Composable charting library
- **date-fns**: Date manipulation utilities

## Deployment Strategy

### Development Environment
- **Local Development**: Vite dev server with Express API
- **Hot Reload**: Automatic reloading for both frontend and backend changes
- **Type Checking**: Real-time TypeScript compilation

### Production Build
- **Frontend**: Static asset generation via Vite
- **Backend**: ES module bundling with esbuild
- **Environment Variables**: DATABASE_URL for database connection
- **Asset Serving**: Express serves static files in production

### Database Management
- **Schema Synchronization**: `db:push` command for schema updates
- **Environment-based Configuration**: Automatic database URL detection
- **Migration Strategy**: Drizzle migrations for schema versioning

The application is designed for easy deployment on platforms like Replit, with automatic detection of development vs. production environments and appropriate tooling configuration for each context.