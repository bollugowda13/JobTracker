# Job Tracker Application

## Live Application

Live URL:https://job-tracker-nu-lyart.vercel.app/

GitHub Repository:https://github.com/bollugowda13/JobTracker

## Demo Login

A dedicated demo account can be used to explore the application.

- **Email:** test4@gmail.com
- **Password:** 12345678

## Project Overview

Job Tracker is a full-stack web application that helps users manage and track their job applications in one place.

Users can register, log in, add job applications, update application details, delete applications, and monitor their application status through a dashboard.

## Features

- User Registration and Login
- Secure Password Hashing using bcrypt
- JWT Authentication
- Add New Job Applications
- View All Job Applications
- Edit Existing Applications
- Delete Job Applications
- Search Applications by Company Name
- Filter Applications by Status
- Dashboard Statistics
- User-specific Application Management
- Protected Frontend and Backend Routes
- Server-side Input Validation
- Centralized Error Handling

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML
- CSS
- Axios
- React Router DOM
- Vite

### Backend
- Node.js
- Express.js
- REST API
- JWT Authentication
- bcryptjs

### Database
- MySQL-compatible TiDB Cloud
- MySQL2

### Development Tools
- Visual Studio Code
- Postman
- Git and GitHub

## Project Structure

```text
JobTracker/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── certs/
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── api.js
│   │   └── main.jsx
│   ├── vercel.json
│   └── package.json
│
├── .gitignore
└── README.md
```

## Database Setup

The application uses a MySQL-compatible TiDB Cloud database.

Create a database named `jobtracker` and configure the database connection using environment variables.

The application uses two main tables:

### Users Table

- id
- name
- email
- password_hash
- created_at

### Applications Table

- id
- user_id
- company
- role
- status
- applied_date
- notes
- created_at

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/bollugowda13/JobTracker.git
cd JobTracker
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder.

Configure your database connection:

```env
PORT=5000
DB_HOST=YOUR_DATABASE_HOST
DB_PORT=4000
DB_USER=YOUR_DATABASE_USERNAME
DB_PASSWORD=YOUR_DATABASE_PASSWORD
DB_NAME=jobtracker
DB_SSL=true
JWT_SECRET=YOUR_PRIVATE_SECRET
```

Use your actual database connection details. Never upload your `.env` file or expose database credentials.

Start the backend:

```bash
node server.js
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local frontend URL displayed in your terminal.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a user |
| POST | /api/auth/login | Login a user |

### Job Applications

All application endpoints require a valid JWT Bearer token.

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/applications | Add application |
| GET | /api/applications | Get all applications |
| GET | /api/applications/:id | Get application by ID |
| PUT | /api/applications/:id | Update application |
| DELETE | /api/applications/:id | Delete application |

## Application Status Options

- Applied
- Interview
- Offer
- Rejected
- Wishlist

## Security

- Passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Protected routes require authentication.
- Users can access only their own job applications.
- Server-side validation checks incoming application data.
- Centralized error handling provides consistent API responses.
- Sensitive configuration is stored in environment variables.

## Future Improvements

- Add email notifications.
- Add application deadlines and reminders.
- Improve dashboard analytics.
- Add pagination for large application lists.

## Deployment

- Frontend: Vercel
- Backend: Render
- Database: TiDB Cloud

## Author

Lekhan Gowda

## Project Status

Completed – Core job application tracking, authentication, CRUD operations, search, filtering, and dashboard functionality implemented.
