# Full Stack Authentication App

A simple full-stack authentication project using:

- React.js
- Node.js
- Express.js
- MongoDB
- JWT Authentication

---

# Features

## Backend
- User Registration
- User Login
- Password Hashing using bcrypt
- JWT Authentication
- Protected Routes
- MongoDB Database

## Frontend
- Register Form
- Login Form
- Protected Profile Page
- JWT stored in localStorage
- Form Validation

---

# Tech Stack

## Frontend
- React.js
- React Router DOM
- Axios

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs
- jsonwebtoken

---

# Installation

## Clone Repository

```bash
git clone <your_repo_link>
```

---

# Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret
```

Run backend:

```bash
npm run dev
```

---

# Frontend Setup

```bash
cd frontend
npm install
```

Create `.env` file:

```env
VITE_API_URL=http://localhost:5000/api/auth
```

Run frontend:

```bash
npm run dev
```

---

# API Routes

## Register
POST `/api/auth/register`

## Login
POST `/api/auth/login`

## Profile
GET `/api/auth/profile`

Requires JWT Token.

---

# Database Schema

## User Schema

```javascript
{
    name: String,
    email: String,
    password: String
}
```

---

# Author

Kiran Deep