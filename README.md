#  MERN Notes App with Authentication (Task-5)

A full-stack Notes Application built using the **MERN Stack** with secure authentication, role-based access control, search, pagination, and protected CRUD operations.

---

#  Features

## 🔐 Authentication & Security

* User Signup & Login
* JWT Authentication
* Password Hashing using bcrypt
* Protected Routes
* Role-Based Access (User/Admin)

---

##  Notes Management

* Create Notes
* View Notes
* Delete Notes
* Search Notes using MongoDB Regex
* Pagination using skip() & limit()

---

## 👤 Authorization

* Users can manage only their own notes
* Admin can access all notes

---

## 🎨 Frontend Features

* Modern Responsive UI
* Gradient Background
* Glassmorphism Design
* React Hooks
* Real-time Updates

---

# 🛠️ Tech Stack

## Frontend

* React.js
* CSS3
* JavaScript

## Backend

* Node.js
* Express.js

## Database

* MongoDB
* Mongoose

## Authentication

* JWT (JSON Web Token)
* bcrypt

---

# 📂 Project Structure

```id="1t9xqk"
mern-task-5/
│
├── backend/
│   ├── server.js
│   ├── .env
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   │
│   └── package.json
│
└── README.md
```

---

# ⚙️ Installation & Setup

## 1️⃣ Clone Repository

```id="7x3mqa"
git clone https://github.com/ravi1683/mern-task-5.git

cd mern-task-5
```

---

# 🔥 Backend Setup

## 2️⃣ Go to Backend Folder

```id="4v8nsp"
cd backend
```

---

## 3️⃣ Install Dependencies

```id="8b2zpw"
npm install
```

---

## 4️⃣ Create `.env` File

```env id="9f5xrl"
PORT=5000

MONGO_URI=mongodb://127.0.0.1:27017/task5DB

JWT_SECRET=mysecretkey
```

---

## 5️⃣ Run Backend Server

```id="6r2mht"
node server.js
```

Backend runs on:

```id="2q8wfn"
http://localhost:5000
```

---

# 🎨 Frontend Setup

## 6️⃣ Open Frontend Folder

```id="3z7xka"
cd frontend
```

---

## 7️⃣ Install Dependencies

```id="1v6wpo"
npm install
```

---

## 8️⃣ Start React App

```id="5m2xqv"
npm start
```

Frontend runs on:

```id="8y4ncl"
http://localhost:3000
```

---

# 🔗 API Endpoints

| Method | Endpoint                  | Description    |
| ------ | ------------------------- | -------------- |
| POST   | `/api/signup`             | Register User  |
| POST   | `/api/login`              | Login User     |
| GET    | `/api/notes`              | Get User Notes |
| POST   | `/api/notes`              | Create Note    |
| DELETE | `/api/notes/:id`          | Delete Note    |
| GET    | `/api/notes/search/:text` | Search Notes   |
| GET    | `/api/notes/page/:page`   | Pagination     |
| GET    | `/api/admin/notes`        | Admin Access   |

---

# 📸 Screenshots

## 🔐 Login Page

*Add screenshot here*

```id="6n9twy"
frontend/screenshots/login.png
```

---

## 📝 Dashboard

*Add screenshot here*

```id="8r5mzp"
frontend/screenshots/dashboard.png
```

---

# 🎯 Learning Outcomes

This project helped in understanding:

* MERN Stack Development
* Authentication & Authorization
* MongoDB CRUD Operations
* JWT Security
* React State Management
* REST APIs
* Search & Pagination
* Full-Stack Integration

---

# 🚀 Future Improvements

*  Edit Notes Feature
*  Dark Mode Toggle
*  Fully Responsive Mobile UI
*  Deployment on Render/Vercel
*  Upload Images in Notes
*  Pin Notes Feature

