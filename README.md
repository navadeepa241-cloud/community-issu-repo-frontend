# Community Issue Reporter

A complete MERN stack web application where users can report civic issues (garbage, potholes, street lights) and admins can manage and update issue status.

## Tech Stack

- **Frontend:** React (Functional Components + Hooks)
- **Backend:** Node.js + Express
- **Database:** MongoDB (Mongoose)
- **Authentication:** JWT
- **Styling:** Custom CSS

## Features

### User Features
- Register and Login with JWT authentication
- Add Issue (title, description, location, optional image)
- View all issues
- Track issue status

### Admin Features
- View all issues
- Update issue status: Pending -> In Progress -> Resolved

## Folder Structure

```
community-issue-reporter/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── issueController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Issue.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── issueRoutes.js
│   ├── uploads/
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── IssueForm.js
│   │   │   └── IssueList.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── Dashboard.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.css
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |
| POST | /api/issues | Create new issue (protected) |
| GET | /api/issues | Get all issues (protected) |
| PUT | /api/issues/:id | Update issue status (protected) |

## Environment Variables

Create a `.env` file inside the `backend` folder:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/community-issue-reporter
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

## Installation & Setup

### Prerequisites
- Node.js installed
- MongoDB installed and running locally

### Step 1: Start MongoDB
Make sure MongoDB is running on your system.

### Step 2: Run the Backend

```bash
cd backend
npm install
npm start
```

Backend will run on `http://localhost:5000`

### Step 3: Run the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

Frontend will run on `http://localhost:3000`

## How to Use

1. Open `http://localhost:3000` in your browser
2. Register a new account or login
3. On the Dashboard, click **"Report Issue"** to add a new civic issue
4. View all reported issues with status badges
5. Click status buttons to update any issue's status
