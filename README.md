# MERN Authentication + Dashboard Application

## 🚀 Tech Stack

### Frontend
- React.js
- React Router
- Axios
- Bootstrap

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

---

## 🔐 Project Overview

- User Registration & Login
- JWT Authentication
- Protected Routes
- Profile Fetch & Update
- Full CRUD (Tasks)
- Search & Filter
- Loading & Error States
- Global API Error Handling

---

# 📂 Project Structure

task-dashboard/
|
|--- backend/
|  |-- models/
|  |-- routes/
|  |-- middleware/
|  |-- config/
|  |-- server.js
|
|--- frontend/
|  |-- src/
|  |-- components/
|  |-- pages/
|  |-- services/
| 
|--- server-log.txt
|--- frontend-log.txt
|--- README.md

---

## 🛠 Setup Instructions

### 1. Clone Repository

git clone https://github.com/albincodemap/task-dashboard.git
cd task-dashboard

---

### 2. Backend Setup

cd backend  
npm install  

Create `.env` file inside backend folder:

PORT=5000  
MONGO_URI=your_mongodb_connection  
JWT_SECRET=your_secret_key  

Run backend:

npm run dev  

---

### 3. Frontend Setup

cd frontend  
npm install  

Run frontend:

npm start  

---

## 🔑 Demo Credentials

Email: demo@example.com  
Password: 123456  

(Or register manually)

---

## 📦 API Endpoints

Auth:
POST /api/v1/auth/register  
POST /api/v1/auth/login  

Profile:
GET /api/v1/me  
PUT /api/v1/me  

Tasks:
GET /api/v1/tasks  
POST /api/v1/tasks  
PUT /api/v1/tasks/:id  
DELETE /api/v1/tasks/:id  

---

## 🏗 How I Would Scale This for Production

1. Deploy frontend to Vercel / Netlify
2. Deploy backend to Render / Railway
3. Use environment variables for secrets
4. Add refresh tokens with rotation
5. Add rate limiting (express-rate-limit)
6. Add request validation (Joi / Zod)
7. Add pagination for tasks
8. Add database indexing for performance
9. Enable CORS configuration properly
10. Add centralized logging (Winston)


--- 

# 📄 License

This project is for educational and demonstration purposes.
