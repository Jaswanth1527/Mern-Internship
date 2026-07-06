# Hospital Management System

A full-stack hospital management system built with React frontend and Node.js backend connected to MongoDB Atlas.

## Setup Instructions

### 1. MongoDB Atlas Setup
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free account and cluster
3. Get your connection string
4. Update `backend/.env` file with your MongoDB URI:
   ```
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/hospital_db?retryWrites=true&w=majority
   ```

### 2. Install Dependencies
Run the setup script:
```bash
setup.bat
```

Or manually:
```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 3. Start the Application

**Backend (Terminal 1):**
```bash
cd backend
npm start
```

**Frontend (Terminal 2):**
```bash
cd frontend
npm start
```

## Features

- User Registration & Authentication
- Doctor Management
- Appointment Booking
- Admin Dashboard
- Patient Profiles

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - User login

### Users
- GET `/api/users` - Get all users
- GET `/api/users/:id` - Get user by ID

### Doctors
- GET `/api/doctors` - Get all doctors
- POST `/api/doctors` - Add new doctor
- GET `/api/doctors/:id` - Get doctor by ID

### Appointments
- GET `/api/appointments` - Get all appointments
- POST `/api/appointments` - Create appointment
- PATCH `/api/appointments/:id` - Update appointment

## Environment Variables

Create `backend/.env` file:
```
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=5000
```

## Tech Stack

**Frontend:**
- React 18
- React Router DOM
- Axios
- CSS3

**Backend:**
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- bcryptjs