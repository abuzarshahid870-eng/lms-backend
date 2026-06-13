# LMS Backend API

A modular RESTful backend for a Learning Management System built with **Node.js**, **Express.js**, and **MongoDB**.

## Features
- JWT-based Authentication (register, login, protected routes)
- Role-based access control: `student`, `instructor`, `admin`
- Full CRUD for Users, Courses, and Categories
- Course enrollment and rating system
- Lecture management per course
- Search and filter courses by category, level, or keyword

## Project Structure

```
lms/
├── server.js
├── .env.example
└── src/
    ├── config/
    │   └── db.js
    ├── models/
    │   ├── User.js
    │   ├── Course.js
    │   └── Category.js
    ├── controllers/
    │   ├── authController.js
    │   ├── userController.js
    │   ├── courseController.js
    │   └── categoryController.js
    ├── routes/
    │   ├── authRoutes.js
    │   ├── userRoutes.js
    │   ├── courseRoutes.js
    │   └── categoryRoutes.js
    └── middleware/
        └── auth.js
```

## Setup

```bash
npm install
cp .env.example .env    # fill in your values
npm start
```

## Environment Variables

| Variable     | Description                  |
|--------------|------------------------------|
| PORT         | Server port (default: 5000)  |
| MONGO_URI    | MongoDB connection string    |
| JWT_SECRET   | Secret key for JWT signing   |
| JWT_EXPIRE   | JWT expiry (e.g. 7d)         |

---

## API Reference

### Auth
| Method | Endpoint            | Access  | Description        |
|--------|---------------------|---------|--------------------|
| POST   | /api/auth/register  | Public  | Register new user  |
| POST   | /api/auth/login     | Public  | Login user         |
| GET    | /api/auth/me        | Private | Get own profile    |

### Users
| Method | Endpoint        | Access       | Description      |
|--------|-----------------|--------------|------------------|
| GET    | /api/users      | Admin        | Get all users    |
| GET    | /api/users/:id  | Admin        | Get single user  |
| PUT    | /api/users/:id  | Private      | Update user      |
| DELETE | /api/users/:id  | Admin        | Delete user      |

### Categories
| Method | Endpoint             | Access  | Description         |
|--------|----------------------|---------|---------------------|
| GET    | /api/categories      | Public  | Get all categories  |
| GET    | /api/categories/:id  | Public  | Get single category |
| POST   | /api/categories      | Admin   | Create category     |
| PUT    | /api/categories/:id  | Admin   | Update category     |
| DELETE | /api/categories/:id  | Admin   | Delete category     |

### Courses
| Method | Endpoint                    | Access             | Description          |
|--------|-----------------------------|--------------------|----------------------|
| GET    | /api/courses                | Public             | Get all courses      |
| GET    | /api/courses/:id            | Public             | Get single course    |
| POST   | /api/courses                | Instructor / Admin | Create course        |
| PUT    | /api/courses/:id            | Instructor / Admin | Update course        |
| DELETE | /api/courses/:id            | Admin              | Delete course        |
| POST   | /api/courses/:id/enroll     | Private            | Enroll in course     |
| POST   | /api/courses/:id/rate       | Private            | Rate & review course |
| POST   | /api/courses/:id/lectures   | Instructor / Admin | Add lecture          |

---

## Example Requests

### Register
```json
POST /api/auth/register
{
  "name": "Abuzar",
  "email": "abuzar@example.com",
  "password": "123456",
  "role": "instructor"
}
```

### Create Course
```json
POST /api/courses
Authorization: Bearer <token>
{
  "title": "Full-Stack Web Development",
  "description": "Learn MERN stack from scratch",
  "category": "<category_id>",
  "price": 49,
  "level": "beginner"
}
```

### Enroll in Course
```
POST /api/courses/<course_id>/enroll
Authorization: Bearer <token>
```
