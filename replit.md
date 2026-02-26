# Saathi House - Women Leading Change

## Overview

This is a full-stack web application for "Women Leading Change," a leadership development programme run by Saathi House (Registered Charity No. 1114219). The platform serves as a public-facing website with information about the programme's mission, vision, and how to join, along with a portal login system for participants and facilitators.

The application is built with a React frontend and Express backend, using PostgreSQL for data persistence. It follows a monorepo structure with shared types and validation schemas between client and server.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **Code Splitting**: React.lazy + Suspense for route-level lazy loading
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style)
- **Animations**: Framer Motion for page transitions and scroll animations
- **Form Handling**: React Hook Form with Zod validation
- **Fonts**: Inter (body) and Jost (display headings)
- **Favicon**: Custom Saathi House moon logo (client/public/favicon.png)

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ES modules)
- **API Pattern**: RESTful endpoints defined in shared routes file
- **Compression**: gzip via compression middleware
- **Build Tool**: esbuild for server bundling, Vite for client

### Performance Optimisations
- Route-level code splitting via React.lazy (all pages lazy-loaded)
- Lightweight metadata endpoints (/api/modules/meta, /api/facilitator-modules/meta) for dashboard listings
- Full module content only fetched when viewing individual modules
- gzip compression on all server responses

### Data Layer
- **ORM**: Drizzle ORM
- **Database**: PostgreSQL
- **Schema Location**: `shared/schema.ts`
- **Migrations**: Drizzle Kit (`npm run db:push`)
- **Validation**: Zod schemas generated from Drizzle schemas via drizzle-zod

### Project Structure
```
client/           # React frontend
  src/
    components/   # Reusable UI components
    pages/        # Route pages (Home, Mission, Join, Login)
    hooks/        # Custom React hooks
    lib/          # Utilities and query client
server/           # Express backend
  index.ts        # Server entry point
  routes.ts       # API route handlers
  storage.ts      # Database access layer
  db.ts           # Database connection
shared/           # Shared between client and server
  schema.ts       # Drizzle database schema
  routes.ts       # API route definitions and types
```

### Design Patterns
- **Shared API Contracts**: Route definitions with Zod schemas in `shared/routes.ts` ensure type safety between frontend and backend
- **Storage Abstraction**: `IStorage` interface in `server/storage.ts` abstracts database operations
- **Component Library**: shadcn/ui components provide consistent, accessible UI primitives

### Color Palette
- Primary: #457B9D (Warmer Blue)
- Secondary: #A8DADC (Soft Blue)
- Accent: #E6A697 (Terracotta/Peach)
- Background: #F8F8F8 (Creamy White)

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via `DATABASE_URL` environment variable
- **connect-pg-simple**: Session storage in PostgreSQL

### UI Libraries
- **Radix UI**: Headless UI primitives (dialogs, dropdowns, tabs, etc.)
- **Lucide React**: Icon library
- **react-icons**: Additional icon sets (social media icons)
- **embla-carousel-react**: Carousel component
- **vaul**: Drawer component
- **cmdk**: Command menu component

### Development Tools
- **Vite**: Development server with HMR
- **Replit Plugins**: Runtime error overlay, cartographer, dev banner (dev only)

### Required Environment Variables
- `DATABASE_URL`: PostgreSQL connection string (required)