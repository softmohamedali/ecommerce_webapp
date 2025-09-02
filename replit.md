# ModernShop E-commerce Platform

## Overview

ModernShop is a modern e-commerce web application built with a full-stack TypeScript architecture. It features a React frontend with Tailwind CSS and shadcn/ui components, Express.js backend API, and PostgreSQL database with Drizzle ORM. The application provides a complete shopping experience including product browsing, cart management, and checkout functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with custom design system using CSS variables
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **State Management**: React Context for cart and UI state, TanStack Query for server state
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful API with organized route handlers
- **Error Handling**: Centralized error handling middleware
- **Request Logging**: Custom middleware for API request logging
- **Development**: Hot reload with Vite integration in development mode

### Database Layer
- **Database**: PostgreSQL (configured for Neon serverless)
- **ORM**: Drizzle ORM with schema-first approach
- **Schema Management**: Centralized schema definitions in shared directory
- **Migrations**: Drizzle Kit for database migrations
- **Validation**: Zod schemas generated from Drizzle tables

### Key Features
- **Product Catalog**: Categories, products with filtering and search
- **Shopping Cart**: Session-based cart with local storage persistence
- **Checkout Process**: Multi-step checkout with order creation
- **Responsive Design**: Mobile-first design with desktop optimization
- **Modal System**: Product quick view and checkout modals
- **Toast Notifications**: User feedback for actions

### Data Models
- **Categories**: Product organization with slugs and metadata
- **Products**: Full product information with pricing, images, and inventory
- **Cart Items**: Session-based cart with product variants
- **Orders**: Order management with customer information

### Storage Strategy
- **Development**: In-memory storage with seeded data
- **Production**: PostgreSQL with Drizzle ORM
- **Session Management**: Browser localStorage for cart persistence

## External Dependencies

### Core Framework Dependencies
- **React**: Frontend framework with hooks and context
- **Express**: Backend web framework
- **Drizzle**: TypeScript ORM for PostgreSQL
- **Vite**: Build tool and development server

### Database & Storage
- **@neondatabase/serverless**: Serverless PostgreSQL driver
- **connect-pg-simple**: PostgreSQL session store

### UI & Styling
- **Tailwind CSS**: Utility-first CSS framework
- **@radix-ui/***: Headless UI components for accessibility
- **class-variance-authority**: Component variant management
- **clsx**: Conditional CSS classes

### State Management & Data Fetching
- **@tanstack/react-query**: Server state management
- **wouter**: Lightweight React router

### Form Handling & Validation
- **react-hook-form**: Form library with validation
- **@hookform/resolvers**: Form validation resolvers
- **zod**: TypeScript-first schema validation
- **drizzle-zod**: Zod schema generation from Drizzle

### Development Tools
- **TypeScript**: Type safety across the stack
- **ESBuild**: Fast JavaScript bundler for production
- **tsx**: TypeScript execution for development
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay

### Additional Libraries
- **date-fns**: Date manipulation utilities
- **lucide-react**: Icon library
- **embla-carousel-react**: Carousel/slider component
- **cmdk**: Command menu component
- **nanoid**: Unique ID generation