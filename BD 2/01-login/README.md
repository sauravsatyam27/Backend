# 🛡️ Node.js Auth API (JWT + Role-Based Access)

This is a simple authentication and authorization backend built with **Node.js**, **Express**, **MongoDB**, and **JWT**.

It supports:

- User **signup** & **login**
- **JWT-based authentication**
- **Role-based authorization** (`Admin`, `Student`, `Visitor`)
- Protected routes using custom **middleware**

---

## 🚀 Tech Stack

- **Node.js**
- **Express.js**
- **MongoDB** + **Mongoose**
- **JWT (jsonwebtoken)**
- **bcrypt** (password hashing)
- **dotenv** (environment variables)

---

## 📁 Project Structure

```bash
01-login/
├── config/
│   └── database.js        # MongoDB connection
├── controller/
│   └── Auth.js            # Signup & Login logic
├── middleware/
│   └── auth.js            # auth, isStudent, isAdmin middleware
├── models/
│   └── User.js            # User schema/model
├── routes/
│   └── user.js            # All auth and protected routes
├── .env                   # Environment variables
├── index.js               # App entry point
├── package.json
└── package-lock.json
