# Job Tracker Application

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
- Responsive User Interface
- User-specific Application Management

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
- MySQL
- MySQL Workbench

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
│   ├── .env
│   └── server.js
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── api.js
│       └── main.jsx
│
├── .gitignore
└── README.md
```

## Database Setup

1. Install MySQL.
2. Open MySQL Workbench.
3. Create a database named `job_tracker`.
4. Create the following tables:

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
- updated_at

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd JobTracker
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder.

Add your own local configuration:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_PASSWORD
DB_NAME=job_tracker
JWT_SECRET=YOUR_PRIVATE_SECRET
```

Never upload your actual `.env` file to GitHub.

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
- Sensitive configuration is stored in environment variables.

## Future Improvements

- Deploy the frontend and backend.
- Add email notifications.
- Add application deadlines and reminders.
- Improve dashboard analytics.
- Add pagination for large application lists.

## Author

Lekhan Gowda

## Project Status

Development in progress.
