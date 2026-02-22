# 📦 Media Capture and Storage Web Application
A full-stack MERN application that allows users to register, login, upload media files, and securely store them in Amazon Web Services S3. Media file information is stored in MongoDB and displayed in a responsive React dashboard.


# 🚀 Features

- User Authentication (Register / Login)
- JWT-based secure authentication
- Upload media files to AWS S3
- View uploaded media in dashboard
- Secure file storage
- Responsive UI using Tailwind CSS
- REST API integration
- MongoDB database storage
- Context API authentication state management


# 🛠️ Tech Stack

## Frontend
- React.js (Vite)
- CSS
- React Router
- Context API

## Backend
- Node.js
- Express.js
- MongoDB  
- Mongoose
- JWT Authentication
- Multer
- AWS SDK
- multer-s3

## Cloud Services
- AWS S3 (File Storage)
- MongoDB (Database)

# ⚙️ Installation and Setup

### Clone Repository
- git clone https://github.com/Anuj-16/media-uploader.git
- cd media-uploader

### Backend Setup
- cd media-storage-backend
- npm install

### Create .env file:***

- PORT=5000
- MONGO_URI= mongo_string_connection_URI
- JWT_SECRET=your_secret_key
- AWS_ACCESS_KEY=your_access_key
- AWS_SECRET_KEY=your_secret_key
- AWS_REGION=ap-south-1
- AWS_BUCKET_NAME=your_bucket_name

### Run backend:
- npm run dev
### Backend runs on:
- http://localhost:5000

### Frontend Setup
- cd media-storage-frontend
- npm install
- npm run dev
### Frontend runs on:
- http://localhost:5173
