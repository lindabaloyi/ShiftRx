# ShiftRx - Healthcare Staffing Marketplace

A full-stack healthcare staffing marketplace that connects healthcare providers with available shifts at various facilities.

## Features

- **Browse Shifts**: View all available shifts with detailed information (facility, location, schedule, hourly rate)
- **Apply for Shifts**: Healthcare providers can apply for open shifts
- **Withdraw Applications**: Providers can withdraw their applications before being hired
- **View Applications**: Track all submitted applications and their status
- **User Switching**: Simulate different provider accounts (for demo purposes)
- **Administrative Hire Endpoint**: API endpoint to mark providers as hired and close shifts

## Tech Stack

- **Frontend**: Next.js 15 with React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: SQLite with Prisma ORM
- **Icons**: Lucide React
- **Styling**: Tailwind CSS 4.0

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up the database:
```bash
npx prisma migrate dev --name init
npx prisma db seed
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5000
```

## Database Schema

### Models

- **User**: Healthcare providers (Alice, Bob, Clara, Peter)
- **Shift**: Available job positions with facility details, schedule, and rates
- **Application**: Junction table linking users to shifts with application status

### Application Status Flow

1. `APPLIED` - User has applied for the shift
2. `WITHDRAWN` - User has withdrawn their application
3. `HIRED` - User has been hired for the shift
4. `REJECTED` - Application was rejected

### Shift Status Flow

1. `OPEN` - Shift is available for applications
2. `HIRED` - Shift has been filled
3. `CANCELLED` - Shift has been cancelled

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/shifts?userId=` | GET | List all shifts with user-specific application status |
| `/api/apply` | POST | Apply for a shift |
| `/api/withdraw` | POST | Withdraw from a shift |
| `/api/applications?userId=` | GET | List all applications for a specific user |
| `/api/hire` | POST | Mark application as HIRED and update shift status |
| `/api/_meta-users` | GET | List all test users for user switching |

## Usage Examples

### Apply for a Shift

```bash
curl -X POST http://localhost:5000/api/apply \
  -H "Content-Type: application/json" \
  -d '{"userId": "USER_ID", "shiftId": "SHIFT_ID"}'
```

### Withdraw Application

```bash
curl -X POST http://localhost:5000/api/withdraw \
  -H "Content-Type: application/json" \
  -d '{"userId": "USER_ID", "shiftId": "SHIFT_ID"}'
```

### Hire a Provider

```bash
curl -X POST http://localhost:5000/api/hire \
  -H "Content-Type: application/json" \
  -d '{"applicationId": "APP_ID", "shiftId": "SHIFT_ID"}'
```

## Project Structure

```
├── pages/
│   ├── api/               # API routes
│   │   ├── shifts.ts      # List all shifts
│   │   ├── apply.ts       # Apply for shift
│   │   ├── withdraw.ts    # Withdraw application
│   │   ├── applications.ts # List user applications
│   │   ├── hire.ts        # Hire provider
│   │   └── _meta-users.ts # List users for switching
│   ├── _app.tsx           # App wrapper
│   └── index.tsx          # Main application page
├── prisma/
│   ├── schema.prisma      # Database schema
│   ├── seed.ts            # Seed data
│   └── migrations/        # Database migrations
├── styles/
│   └── globals.css        # Global styles with Tailwind
└── public/                # Static assets
```

## Design Decisions

### Why SQLite?
SQLite provides zero-configuration persistence perfect for development and prototyping. For production, the schema can easily migrate to PostgreSQL using Prisma's database-agnostic approach.

### Why Simulated Authentication?
To focus on core business logic without the complexity of full authentication. In production, this would be replaced with NextAuth.js or similar OAuth/JWT-based authentication.

### Why Pages Router?
Simplicity for this prototype. The Pages Router provides straightforward API routes and page structure that's easy to understand and extend.

## Future Enhancements

- Full authentication system with OAuth/JWT
- Role-based access control (Providers vs. Administrators)
- Real-time notifications for shift updates
- Email notifications for application status changes
- Advanced filtering and search for shifts
- Calendar integration for shift scheduling
- Payment processing for shift payouts
- Mobile-responsive design improvements

## Development Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run database migrations
npx prisma migrate dev

# Seed the database
npx prisma db seed

# Open Prisma Studio (database GUI)
npx prisma studio
```

## License

This project was created as a take-home challenge to demonstrate full-stack development skills.
