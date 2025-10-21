# Healthcare Staffing Marketplace

## Overview

This is a healthcare staffing marketplace application that connects healthcare providers (nurses, pharmacy technicians) with available shifts at various facilities. The platform allows providers to browse open shifts, apply for positions, withdraw applications, and track their application status. The system also supports administrative hiring actions to mark providers as hired and close shift positions.

Built as a full-stack Next.js application, this project demonstrates modern web development practices with a focus on type safety, database operations, and clean API design.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: Next.js with React 19
- **Pages-based routing**: The application uses Next.js Pages Router (not App Router) with a single main page (`pages/index.tsx`) that serves as the primary UI
- **Component structure**: Single-page application with dynamic state management using React hooks and tab-based navigation
- **Navigation system**: Three main tabs accessible via sidebar - Home, Shifts, and Applications
  - **Home tab**: Dashboard with promotional cards, upcoming shifts preview, available shifts preview, and performance metrics
  - **Shifts tab**: Full listing of all available shifts in the system
  - **Applications tab**: Complete view of user's application history with color-coded status badges
- **Styling approach**: Tailwind CSS 3.x for utility-first styling with global styles defined in `styles/globals.css`
- **Icon system**: Lucide React for consistent iconography throughout the UI
- **TypeScript integration**: Fully typed components and API responses for type safety

**Status Badge System**: Application statuses are visually distinguished with color-coded badges:
- **APPLIED**: Blue badge (bg-blue-100 text-blue-700) - indicates active application pending review
- **WITHDRAWN**: Gray badge (bg-gray-100 text-gray-700) - indicates user has withdrawn their application
- **HIRED**: Green badge (bg-green-100 text-green-700) - indicates provider was hired for the shift

**Design Rationale**: The pages-based architecture was chosen for simplicity in this prototype, making it easy to add new routes. The tab-based navigation provides clear separation of concerns while maintaining a single-page experience. Tailwind CSS provides rapid UI development without custom CSS files, while TypeScript ensures type safety across the codebase.

### Backend Architecture

**API Layer**: Next.js API Routes (serverless functions)
- **RESTful endpoints**: Simple REST API design with dedicated routes for each action
  - `GET /api/shifts` - Fetch all shifts with optional user-specific application status
  - `POST /api/apply` - Submit shift application
  - `POST /api/withdraw` - Withdraw an existing application
  - `GET /api/applications` - Fetch user's application history
  - `POST /api/hire` - Administrative endpoint to hire a provider
  - `GET /api/_meta-users` - Fetch available users for user switching

**Database Layer**: Prisma ORM
- **ORM choice**: Prisma for type-safe database access and migrations
- **Database**: SQLite for local development (can be swapped for PostgreSQL in production)
- **Schema design**: 
  - `User` model for healthcare providers
  - `Shift` model for available positions with facility details, schedule, and status tracking
  - `Application` model as a junction table connecting users to shifts with application status
  - Composite unique constraint on `Application` (`shiftId_userId`) prevents duplicate applications

**Design Rationale**: API routes provide a clean separation between frontend and backend logic. Prisma was selected for its excellent TypeScript integration and database migration capabilities. SQLite enables quick local development without infrastructure setup, though the Prisma abstraction allows easy migration to production databases.

**Data Flow**:
1. User selects their identity from a dropdown (simulates authentication)
2. Frontend fetches shifts with user-specific application status
3. User actions trigger POST requests to respective API endpoints
4. API routes validate requests, perform database operations via Prisma
5. Frontend updates based on successful responses

**Validation & Error Handling**:
- Request validation checks for required parameters
- Business logic validation (e.g., cannot apply to closed shifts, cannot withdraw hired applications)
- Transactional updates for hire operations to ensure data consistency
- HTTP status codes communicate success/failure states

### Data Storage

**Primary Database**: SQLite (via Prisma)
- **Models**:
  - `User`: Provider information (id, name, email)
  - `Shift`: Job postings with facility, location, schedule, hourly rate, and status
  - `Application`: Links users to shifts with application status (APPLIED, WITHDRAWN, HIRED)

**Data Seeding**: `prisma/seed.ts` provides initial data
- Pre-populated users (Alice, Bob, Clara, Peter)
- Sample pharmacy technician shifts at various facilities
- Configured in package.json to run with `ts-node`

**Design Rationale**: SQLite provides zero-configuration persistence suitable for development and small-scale deployments. The schema uses proper relational modeling with foreign keys and constraints. The composite unique index on applications prevents duplicate entries and enables efficient lookups.

**Future Considerations**: 
- SQLite is suitable for prototyping but should be migrated to PostgreSQL for production
- Prisma's database-agnostic approach makes this migration straightforward
- Current schema can scale with additional indexes on frequently queried fields

### Authentication & Authorization

**Current Implementation**: Simulated authentication via user selection
- Dropdown menu allows switching between different provider accounts
- No password authentication or session management
- `userId` passed in API requests to identify the acting user

**Design Rationale**: For this prototype, a simple user switcher demonstrates multi-user functionality without the complexity of full authentication. This allows focus on core business logic.

**Production Requirements** (not yet implemented):
- Add NextAuth.js or similar for OAuth/JWT-based authentication
- Implement session management with secure HTTP-only cookies
- Add middleware to protect API routes and verify user identity
- Introduce role-based access control (providers vs. administrators)
- Secure the `/api/hire` endpoint for admin-only access

## External Dependencies

### Core Framework Dependencies
- **Next.js 15.2.3**: React framework providing server-side rendering, API routes, and routing
- **React 19.0.0** & **React DOM 19.0.0**: UI library and rendering

### Database & ORM
- **Prisma 6.17.1**: Type-safe ORM for database operations
- **@prisma/client 6.17.1**: Generated Prisma client for database queries
- **ts-node 10.9.2**: Required for running Prisma seed scripts with TypeScript

### Styling & UI
- **Tailwind CSS 4.0.15**: Utility-first CSS framework
- **Lucide React 0.546.0**: Icon library for UI elements

### Development Tools
- **TypeScript 5.8.2**: Static type checking
- **ESLint 9.23.0** with **eslint-config-next 15.2.3**: Code linting and formatting
- **@types packages**: TypeScript definitions for Node, React, and React DOM

### Infrastructure Notes
- Application configured to run on port 5000 with hostname 0.0.0.0 for Replit compatibility
- Development server: `npm run dev`
- Production build: `npm run build` followed by `npm start`
- Database seeding: Automatic via Prisma with `prisma db seed`

### External Services
Currently none - the application is self-contained with local SQLite storage. Future integrations might include:
- Email service for application notifications
- Payment processing for shift payouts
- SMS notifications for shift reminders
- Calendar integration for scheduling