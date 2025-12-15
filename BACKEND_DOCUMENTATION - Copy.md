# Evenity Backend Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [Database Schema](#database-schema)
3. [Backend Architecture](#backend-architecture)
4. [API Endpoints](#api-endpoints)
5. [Authentication](#authentication)
6. [Business Logic](#business-logic)

## Project Overview

Evenity is a fullstack event management application built with Next.js that allows users to organize events, assign tasks, and collaborate with team members. The platform has three main user roles:
- **Event Organizer (EO)**: Creates events and manages all aspects
- **Inti**: Has similar abilities to EO but with limited powers
- **Member**: Can join events and receive task assignments

## Database Schema

Based on the Prisma schema, the database consists of the following models:

### User Model
```prisma
model User {
  id              Int              @id @default(autoincrement())
  name            String           @db.VarChar(64)
  email           String           @unique @db.VarChar(64)
  profile_picture String?          @unique @db.VarChar(64)
  password        String           @db.VarChar(255)
  created_at      DateTime         @default(now()) @db.Timestamptz(6)
  updated_at      DateTime         @updatedAt @db.Timestamptz(6)

  // Relations
  comments        TaskComment[]
  assignments     Assignment[]
  notifications   Notification[]
}
```

### Event Model
```prisma
model Event {
  id          Int          @id @default(autoincrement())
  unique_code String       @unique @db.VarChar(16)
  name        String       @db.VarChar(64)
  description String?
  created_at  DateTime     @default(now()) @db.Timestamptz(6)
  updated_at  DateTime     @updatedAt @db.Timestamptz(6)

  // Relations
  assignments Assignment[]
}
```

### Task Model
```prisma
model Task {
  id         Int            @id @default(autoincrement())
  name       String         @db.VarChar(64)
  is_done    Boolean
  due_date   DateTime?      @db.Timestamptz(6)
  created_at DateTime       @default(now()) @db.Timestamptz(6)
  updated_at DateTime       @updatedAt @db.Timestamptz(6)

  // Relations
  comments   TaskComment[]
}
```

### Assignment Model
```prisma
model Assignment {
  id          Int              @id @default(autoincrement())
  event_id    Int
  user_id     Int
  role        assignment_role?  // EO, ADMIN (Inti), MEMBER
  custom_role String?          @db.VarChar(64)
  created_at  DateTime         @default(now()) @db.Timestamptz(6)
  updated_at  DateTime         @updatedAt @db.Timestamptz(6)

  // Relations
  event Event @relation(fields: [event_id], references: [id])
  user  User  @relation(fields: [user_id], references: [id])
}
```

### TaskComment Model
```prisma
model TaskComment {
  id         Int       @id @default(autoincrement())
  user_id    Int
  task_id    Int
  content    String
  created_at DateTime  @default(now()) @db.Timestamptz(6)
  updated_at DateTime  @updatedAt @db.Timestamptz(6)

  // Relations
  user User @relation(fields: [user_id], references: [id])
  task Task @relation(fields: [task_id], references: [id])
}
```

### Notification Model
```prisma
model Notification {
  id         Int      @id @default(autoincrement())
  user_id    Int
  subject    String    @db.VarChar(128)
  body       String
  is_read    Boolean   @default(false)
  created_at DateTime  @default(now()) @db.Timestamptz(6)
  updated_at DateTime  @updatedAt @db.Timestamptz(6)

  // Relations
  user User @relation(fields: [user_id], references: [id])
}
```

### assignment_role Enum
```prisma
enum assignment_role {
  EO
  ADMIN  // Inti role
  MEMBER
}
```

## Backend Architecture

### Technology Stack
- **Framework**: Next.js 16.0.5 (with App Router)
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Password Hashing**: bcryptjs
- **Database Adapter**: Prisma PostgreSQL adapter

### Layer Structure
The backend follows a clean architecture pattern:

```
src/
├── app/               # Next.js app router pages and API routes
│   ├── api/          # API endpoints
│   ├── actions/      # Server actions
│   └── ...
├── domain/           # Business logic layer
│   ├── user/         # User-related business logic
│   ├── event/        # Event-related business logic
│   └── ...
├── lib/              # Utilities and configuration
└── prisma/           # Database schema and migrations
```

### Domain Layer
The domain layer contains:
- DTOs (Data Transfer Objects) for type safety
- Repository interfaces abstracting data access
- Repository implementations using Prisma
- Factory classes for dependency injection

### Prisma Client Setup
The application uses Prisma with a PostgreSQL adapter:
```typescript
import { PrismaClient } from "@prisma/client";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const adapter = new PrismaPg(pool);

export const prisma = new PrismaClient({
  adapter,
});
```

## API Endpoints

### Authentication Endpoints

#### POST /api/auth/[...nextauth]
NextAuth.js endpoint for handling authentication flows including:
- JWT session management
- Credential-based login
- Password verification using bcryptjs

### User Management Endpoints

#### POST /api/user/register
- **Description**: Registers a new user
- **Request Body**: 
  ```json
  {
    "name": "string",
    "email": "string",
    "password": "string"
  }
  ```
- **Response**: Redirects to login page or returns error

#### GET /api/user/profile
- **Description**: Retrieves user profile information
- **Authentication**: JWT required
- **Response**: User DTO

#### PUT /api/user/profile
- **Description**: Updates user profile information
- **Authentication**: JWT required
- **Request Body**: 
  ```json
  {
    "name": "string",
    "profilePicture": "string"
  }
  ```
- **Response**: Updated user DTO

### Event Management Endpoints

#### GET /api/event
- **Description**: Retrieves all events for the authenticated user
- **Authentication**: JWT required
- **Response**: Array of Event DTOs

#### POST /api/event
- **Description**: Creates a new event
- **Authentication**: JWT required
- **Request Body**: 
  ```json
  {
    "name": "string",
    "description": "string"
  }
  ```
- **Response**: Created Event DTO

#### GET /api/event/{id}
- **Description**: Retrieves a specific event by ID
- **Authentication**: JWT required
- **Response**: Event DTO

#### DELETE /api/event/{id}
- **Description**: Deletes a specific event (EO only)
- **Authentication**: JWT required
- **Response**: Success or error message

#### POST /api/event/join
- **Description**: Joins an event using a unique code
- **Authentication**: JWT required
- **Request Body**: 
  ```json
  {
    "uniqueCode": "string"
  }
  ```
- **Response**: Assignment DTO

### Task Management Endpoints

#### GET /api/event/{eventId}/task
- **Description**: Retrieves all tasks for a specific event
- **Authentication**: JWT required
- **Response**: Array of Task DTOs

#### POST /api/event/{eventId}/task
- **Description**: Creates a new task for an event (EO/Inti only)
- **Authentication**: JWT required
- **Request Body**: 
  ```json
  {
    "name": "string",
    "dueDate": "datetime"
  }
  ```
- **Response**: Created Task DTO

#### PUT /api/task/{id}/complete
- **Description**: Marks a task as completed
- **Authentication**: JWT required  
- **Response**: Updated Task DTO

#### DELETE /api/task/{id}
- **Description**: Deletes a task (EO/Inti only)
- **Authentication**: JWT required
- **Response**: Success or error message

### Assignment Management Endpoints

#### GET /api/event/{eventId}/members
- **Description**: Retrieves all members of an event with their roles
- **Authentication**: JWT required
- **Response**: Array of Assignment DTOs with User details

#### POST /api/event/{eventId}/assign
- **Description**: Assigns a task to a member (EO/Inti only)
- **Authentication**: JWT required
- **Request Body**: 
  ```json
  {
    "taskId": "int",
    "userId": "int",
    "role": "assignment_role"
  }
  ```
- **Response**: Assignment DTO

#### DELETE /api/assignment/{id}
- **Description**: Removes an assignment (EO only)
- **Authentication**: JWT required
- **Response**: Success or error message

#### PUT /api/assignment/{id}/role
- **Description**: Updates a member's role (EO only)
- **Authentication**: JWT required
- **Request Body**: 
  ```json
  {
    "role": "assignment_role"
  }
  ```
- **Response**: Updated Assignment DTO

### Notification Endpoints

#### GET /api/notification
- **Description**: Retrieves all notifications for the authenticated user
- **Authentication**: JWT required
- **Response**: Array of Notification DTOs

#### PUT /api/notification/{id}/read
- **Description**: Marks a notification as read
- **Authentication**: JWT required
- **Response**: Updated Notification DTO

#### PUT /api/notification/mark-all-read
- **Description**: Marks all notifications as read
- **Authentication**: JWT required
- **Response**: Success message

### Task Comment Endpoints

#### GET /api/task/{taskId}/comments
- **Description**: Retrieves all comments for a specific task
- **Authentication**: JWT required
- **Response**: Array of TaskComment DTOs

#### POST /api/task/{taskId}/comment
- **Description**: Creates a new comment on a task
- **Authentication**: JWT required
- **Request Body**: 
  ```json
  {
    "content": "string"
  }
  ```
- **Response**: Created TaskComment DTO

#### PUT /api/comment/{id}
- **Description**: Updates a comment (author only)
- **Authentication**: JWT required
- **Request Body**: 
  ```json
  {
    "content": "string"
  }
  ```
- **Response**: Updated TaskComment DTO

#### DELETE /api/comment/{id}
- **Description**: Deletes a comment (author or EO only)
- **Authentication**: JWT required
- **Response**: Success or error message

## Authentication

### NextAuth.js Configuration
The application uses NextAuth.js with JWT session strategy:

- **Session Strategy**: JWT
- **Provider**: Credentials (email/password)
- **Password Validation**: bcryptjs comparison
- **Token Structure**: 
  ```json
  {
    "id": "user_id",
    "name": "user_name", 
    "email": "user_email"
  }
  ```

### Authentication Flow
1. User submits email and password to login endpoint
2. System retrieves user from database by email
3. Password is verified using bcryptjs comparison
4. If valid, JWT token is generated and returned
5. Subsequent requests include the JWT in the Authorization header

## Business Logic

### User Registration Process
1. Validate input (name, email, password)
2. Hash password using bcryptjs
3. Create user record in database
4. Redirect to login page

### Event Creation Process
1. Validate event name and description
2. Generate unique code (16 characters hex)
3. Create event record in database
4. Assign creator as EO (Event Organizer)

### Event Joining Process
1. Validate unique code
2. Verify event exists
3. Create assignment record with MEMBER role
4. Send notification to EO about new member

### Task Assignment Process
1. Verify user has EO or Inti role for the event
2. Validate task and user exist in the event
3. Create assignment record linking user to task
4. Send notification to assigned user

### Role-Based Access Control
- **EO**: Can create, edit, delete events and tasks; assign roles; remove members
- **Inti**: Can create, edit, delete tasks; assign tasks to members
- **Member**: Can view tasks, mark tasks as complete, comment on tasks

### Notification System
- EO receives notifications when new members join
- Members receive notifications when assigned tasks
- System sends completion notifications to EO when tasks are marked complete