# MERN Auth & Notes App

A secure and modern note-taking application built with the MERN stack (MongoDB, Express, React, Node.js). This project features a robust authentication system including Google OAuth, Email Verification, and Password Recovery flows, paired with a clean user interface.

## 🚀 Features

- **User Authentication**: Secure Login & Signup with JWT (JSON Web Tokens).
- **Social Login**: Seamless Google OAuth 2.0 integration using Passport.js.
- **Security**: 
  - Email Verification via OTP (One-Time Password).
  - Forgot & Change Password workflows.
  - Protected Routes for authenticated users.
- **Note Taking**: Create and manage your personal notes (Core feature).
- **Modern UI**: built with **React**, **TailwindCSS**, and **Shadcn/UI** components.

## 🛠️ Tech Stack

### Frontend
- **Framework**: React (Vite)
- **Styling**: TailwindCSS, Shadcn/UI
- **State/Routing**: React Router DOM, Context API
- **HTTP Client**: Axios

### Backend
- **Runtime**: Node.js & Express.js
- **Database**: MongoDB (with Mongoose)
- **Authentication**: Passport.js, JWT, Bcrypt
- **Validation**: Yup
- **Email**: Nodemailer

## 📚 Important Resources & References

Here are some critical resources used in the development of the authentication and email systems:

- **Nodemailer Documentation**:  
  [https://nodemailer.com/](https://nodemailer.com/)  
  *Official documentation for sending emails from Node.js.*

- **Passport Google OAuth 2.0 Strategy**:  
  [https://www.passportjs.org/packages/passport-google-oauth20/](https://www.passportjs.org/packages/passport-google-oauth20/)  
  *Documentation for integrating Google Sign-In.*

- **Google Cloud Console**:  
  [https://console.cloud.google.com/](https://console.cloud.google.com/)  
  *Manage OAuth credentials (Client ID & Secret) and APIs.*

- **Troubleshooting Nodemailer**:  
  [Stack Overflow: Username and Password not accepted](https://stackoverflow.com/questions/45478293/username-and-password-not-accepted-when-using-nodemailer)  
  *Helpful thread for resolving common SMTP authentication errors.*

## ⚡ Getting Started

### 1. Clone the repository
```bash
git clone <repository-url>
cd MERN-AUTH
```

### 2. Backend Setup
Navigate to the backend directory and install dependencies:
```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory with the following variables:
```env
PORT=8000
MONGO_URI=your_mongodb_connection_string
ACCESS_TOKEN_SECRET=your_jwt_secret_key
REFRESH_TOKEN_SECRET=your_refresh_token_secret

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:8000/auth/google/callback

# Nodemailer (Email)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
Navigate to the frontend directory and install dependencies:
```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend` directory:
```env
VITE_BACKEND_URL=http://localhost:8000
```

Start the frontend development server:
```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173` to see the app in action!
