# Evenity Backend

This is the backend implementation for the Evenity event management application, built with Next.js API routes following clean architecture principles.

## Architecture

The backend follows a clean architecture pattern with the following layers:

```
src/
├── app/               # Next.js app router pages and API routes
│   ├── api/          # API endpoints
│   ├── actions/      # Server actions
│   └── ...
├── domain/           # Business logic layer
│   ├── user/         # User-related business logic
│   ├── event/        # Event-related business logic
│   ├── task/         # Task-related business logic
│   ├── assignment/   # Assignment-related business logic
│   ├── notification/ # Notification-related business logic
│   └── comment/      # Comment-related business logic
├── lib/              # Utilities and configuration
└── prisma/           # Database schema and migrations
```

## Domain Structure

Each domain contains:
- DTOs (Data Transfer Objects) for type safety
- Repository interfaces abstracting data access
- Repository implementations using Prisma
- Factory classes for dependency injection

## API Endpoints

### Authentication Endpoints
- `POST /api/auth/[...nextauth]` - NextAuth.js endpoint

### User Management Endpoints
- `POST /api/user/register` - Register new user
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile

### Event Management Endpoints
- `GET /api/event` - Get all events for authenticated user
- `POST /api/event` - Create new event
- `GET /api/event/{id}` - Get specific event
- `DELETE /api/event/{id}` - Delete specific event (EO only)
- `POST /api/event/join` - Join event using unique code

### Task Management Endpoints
- `GET /api/event/{eventId}/task` - Get all tasks for specific event
- `POST /api/event/{eventId}/task` - Create new task (EO/Inti only)
- `PUT /api/task/{id}/complete` - Mark task as completed
- `DELETE /api/task/{id}` - Delete task (EO/Inti only)

### Assignment Management Endpoints
- `GET /api/event/{eventId}/members` - Get all members of event
- `POST /api/event/{eventId}/assign` - Assign task to member (EO/Inti only)
- `DELETE /api/assignment/{id}` - Remove assignment (EO only)
- `PUT /api/assignment/{id}/role` - Update member role (EO only)

### Notification Endpoints
- `GET /api/notification` - Get all notifications for user
- `PUT /api/notification/{id}/read` - Mark notification as read
- `PUT /api/notification/mark-all-read` - Mark all notifications as read

### Task Comment Endpoints
- `GET /api/task/{taskId}/comments` - Get all comments for task
- `POST /api/task/{taskId}/comment` - Create new comment
- `PUT /api/comment/{id}` - Update comment (author only)
- `DELETE /api/comment/{id}` - Delete comment (author or EO only)

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables in `.env.local`:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/evenity_db"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-nextauth-secret-key"
BCRYPT_SALT_ROUNDS=12
```

3. Run database migrations:
```bash
npx prisma db push
# or
npx prisma migrate dev
```

4. Start the development server:
```bash
npm run dev
```

## Environment Variables

- `DATABASE_URL` - PostgreSQL database connection string
- `NEXTAUTH_URL` - URL of your application
- `NEXTAUTH_SECRET` - Secret for NextAuth encryption
- `BCRYPT_SALT_ROUNDS` - Salt rounds for password hashing (default: 12)

## Business Logic

### User Registration Process
1. Validate input (name, email, password)
2. Hash password using bcryptjs
3. Create user record in database

### Event Creation Process
1. Validate event name and description
2. Generate unique code (16 characters hex)
3. Create event record in database
4. Assign creator as EO (Event Organizer)

### Event Joining Process
1. Validate unique code
2. Verify event exists
3. Create assignment record with MEMBER role

### Role-Based Access Control
- **EO**: Can create, edit, delete events and tasks; assign roles; remove members
- **Inti**: Can create, edit, delete tasks; assign tasks to members
- **Member**: Can view tasks, mark tasks as complete, comment on tasks