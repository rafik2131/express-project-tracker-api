# Express + MongoDB CRUD API

A modular REST API with Express and MongoDB (Mongoose) that implements CRUD operations, JWT authentication, and role-based authorization.

## Features

- User registration and login with JWT tokens
- Role-based authorization (admin and member roles)
- Project management with full CRUD operations
- Task management within projects
- Members can manage only their own data
- Admins can manage everything

## Quick Start

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

# Edit .env file:
# MONGO_URL=mongodb://localhost:27017/project-tracker
# PORT=3000
# JWT_SECRET=your-secret-key

# Start the server
npm run dev
```

Server runs on `http://localhost:3000`

## API Endpoints

### Authentication

**POST** `/api/auth/register`  
Register a new user (email, password, role)

**POST** `/api/auth/login`  
Login with email and password

### Projects

All project endpoints require authentication token in header:
```
Authorization: Bearer <your-jwt-token>
```

**POST** `/api/projects`  
Create a new project

**GET** `/api/projects`  
Get all projects (members see only their own, admins see all)

**GET** `/api/projects/:id`  
Get project by ID

**PUT** `/api/projects/:id`  
Update project

**DELETE** `/api/projects/:id`  
Delete project

### Tasks

**POST** `/api/projects/:id/tasks`  
Add task to project

**PUT** `/api/projects/:id/tasks/:taskId`  
Update task

**DELETE** `/api/projects/:id/tasks/:taskId`  
Delete task

## Role-Based Authorization

- **member**: Can create and manage only their own projects and tasks
- **admin**: Can view and manage all projects and tasks from all users

## Technologies

- Express.js
- MongoDB + Mongoose
- JWT (jsonwebtoken)
- Bcrypt (password hashing)
- Dotenv

## Example Request

```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123","role":"member"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'

# Create project (use token from login response)
curl -X POST http://localhost:3000/api/projects \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"name":"My Project","description":"Project description","status":"planning"}'
```
