# Evenity API Documentation

## Base URL
```
http://localhost:3000/api
```

## Authentication
Most endpoints require authentication via JWT token. Include the token in the Authorization header:
```
Authorization: Bearer <token>
```

## Common Response Format

Success responses:
```json
{
  "id": 1,
  "name": "Example",
  "...": "..."
}
```

Error responses:
```json
{
  "error": "Error message"
}
```

## Endpoints

### Authentication

#### POST /auth/[...nextauth]
NextAuth.js authentication endpoint for login, logout, and session management.

---

### User

#### POST /user/register
Register a new user.

**Request Body:**
```json
{
  "name": "string",
  "email": "string",
  "password": "string"
}
```

**Response:**
```json
{
  "id": 1,
  "name": "string",
  "email": "string",
  "profilePicture": "string or null",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

#### GET /user/profile
Get authenticated user's profile information.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "id": 1,
  "name": "string",
  "email": "string",
  "profilePicture": "string or null",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

#### PUT /user/profile
Update authenticated user's profile information.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "name": "string",
  "profilePicture": "string"
}
```

**Response:**
```json
{
  "id": 1,
  "name": "string",
  "email": "string",
  "profilePicture": "string or null",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

---

### Event

#### GET /event
Get all events for the authenticated user.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
[
  {
    "id": 1,
    "uniqueCode": "string",
    "name": "string",
    "description": "string or null",
    "createdAt": "datetime",
    "updatedAt": "datetime"
  }
]
```

#### POST /event
Create a new event.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "name": "string",
  "description": "string"
}
```

**Response:**
```json
{
  "id": 1,
  "uniqueCode": "string",
  "name": "string",
  "description": "string or null",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

#### GET /event/{id}
Get a specific event.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "id": 1,
  "uniqueCode": "string",
  "name": "string",
  "description": "string or null",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

#### DELETE /event/{id}
Delete a specific event (EO only).

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "message": "Event deleted successfully"
}
```

#### POST /event/join
Join an event using a unique code.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "uniqueCode": "string"
}
```

**Response:**
```json
{
  "id": 1,
  "eventId": 2,
  "userId": 3,
  "role": "MEMBER",
  "customRole": "string or null",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

---

### Task

#### GET /event/{eventId}/task
Get all tasks for a specific event.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "string",
    "isDone": true,
    "dueDate": "datetime or null",
    "createdAt": "datetime",
    "updatedAt": "datetime"
  }
]
```

#### POST /event/{eventId}/task
Create a new task for an event (EO/Inti only).

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "name": "string",
  "dueDate": "datetime"
}
```

**Response:**
```json
{
  "id": 1,
  "name": "string",
  "isDone": false,
  "dueDate": "datetime or null",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

#### PUT /task/{id}/complete
Mark a task as completed.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "isDone": true
}
```

**Response:**
```json
{
  "id": 1,
  "name": "string",
  "isDone": true,
  "dueDate": "datetime or null",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

#### DELETE /task/{id}
Delete a task (EO/Inti only).

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "message": "Task deleted successfully"
}
```

---

### Assignment

#### GET /event/{eventId}/members
Get all members of an event with their roles.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
[
  {
    "id": 1,
    "eventId": 2,
    "userId": 3,
    "role": "MEMBER",
    "customRole": "string or null",
    "createdAt": "datetime",
    "updatedAt": "datetime",
    "user": {
      "id": 3,
      "name": "string",
      "email": "string"
    }
  }
]
```

#### POST /event/{eventId}/assign
Assign a user to an event with a specific role (EO/Inti only).

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "userId": "int",
  "role": "assignment_role"
}
```

**Response:**
```json
{
  "id": 1,
  "eventId": 2,
  "userId": 3,
  "role": "MEMBER",
  "customRole": "string or null",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

#### DELETE /assignment/{id}
Remove a member from an event (EO only).

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "message": "Member removed successfully"
}
```

#### PUT /assignment/{id}/role
Update a member's role (EO only).

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "role": "assignment_role"
}
```

**Response:**
```json
{
  "id": 1,
  "eventId": 2,
  "userId": 3,
  "role": "ADMIN",
  "customRole": "string or null",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

---

### Notification

#### GET /notification
Get all notifications for the authenticated user.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
[
  {
    "id": 1,
    "userId": 2,
    "subject": "string",
    "body": "string",
    "isRead": false,
    "createdAt": "datetime",
    "updatedAt": "datetime"
  }
]
```

#### PUT /notification/{id}/read
Mark a notification as read.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "id": 1,
  "userId": 2,
  "subject": "string",
  "body": "string",
  "isRead": true,
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

#### PUT /notification/mark-all-read
Mark all notifications as read.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "message": "All notifications marked as read"
}
```

---

### Comment

#### GET /task/{taskId}/comment
Get all comments for a specific task.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
[
  {
    "id": 1,
    "userId": 2,
    "taskId": 3,
    "content": "string",
    "createdAt": "datetime",
    "updatedAt": "datetime"
  }
]
```

#### POST /task/{taskId}/comment
Create a new comment on a task.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "content": "string"
}
```

**Response:**
```json
{
  "id": 1,
  "userId": 2,
  "taskId": 3,
  "content": "string",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

#### PUT /comment/{id}
Update a comment (author only).

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "content": "string"
}
```

**Response:**
```json
{
  "id": 1,
  "userId": 2,
  "taskId": 3,
  "content": "updated string",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

#### DELETE /comment/{id}
Delete a comment (author or EO only).

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "message": "Comment deleted successfully"
}
```