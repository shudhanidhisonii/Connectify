# Connectify

A full-stack video conferencing application built with Node.js/Express backend and React frontend.

## Features

- User authentication
- Real-time video meetings
- Socket.io integration for real-time communication
- Meeting history tracking
- User management

## Project Structure

```
vc/
├── backend/              # Express.js backend server
│   ├── src/
│   │   ├── app.js       # Main application file
│   │   ├── controllers/ # Business logic
│   │   ├── models/      # Database models
│   │   └── routes/      # API routes
│   └── package.json
│
└── frontend/            # React + Vite frontend application
    ├── src/
    │   ├── pages/       # Page components
    │   ├── context/     # React context for state management
    │   ├── utils/       # Utility functions
    │   ├── styles/      # CSS modules
    │   └── App.jsx      # Main App component
    └── package.json
```

## Installation

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables (create `.env` file if needed)

4. Start the server:
```bash
npm start
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173` (default Vite port)

## Technology Stack

**Backend:**
- Node.js
- Express.js
- Socket.io

**Frontend:**
- React
- Vite
- CSS Modules

## API Routes

- User authentication endpoints
- Meeting management endpoints
- User profile endpoints

See `backend/src/routes/` for detailed route information.
---

**⭐ If you like this project, consider giving it a star!**
