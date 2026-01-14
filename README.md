# Team Task Board

A full-stack Kanban-style task management application with a React frontend, Node/Express backend, and SQLite database.

## Features

- **Kanban Board:** Three columns (To Do, In Progress, Done)
- **Task Management:** Create, read, update, and delete tasks
- **Task Movement:** Move tasks between columns via drag-and-drop or arrow buttons
- **Task Fields:**
  - Title (required, max 100 characters)
  - Description (optional)
  - Priority (Low, Medium, High)
  - Assignee (optional)
  - Due Date (optional)
- **Data Persistence:** All tasks saved to SQLite database
- **Real-time Updates:** UI updates immediately on data changes
- **Responsive Design:** Works on desktop and tablet viewports

## Technology Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18, Vite |
| **Backend** | Node.js, Express |
| **Database** | SQLite |
| **State Management** | Context API + Custom Hooks |
| **HTTP Client** | Native Fetch API |

## Project Structure

```
planning-with-files-example/
├── backend/                    # Node/Express backend
│   ├── controllers/            # Request handlers
│   ├── database/               # SQLite database and connection
│   ├── middleware/             # Validation middleware
│   ├── routes/                 # API route definitions
│   ├── server.js               # Express server entry point
│   ├── package.json            # Backend dependencies
│   └── test-e2e.js             # End-to-end API tests
│
├── frontend/                   # React frontend
│   ├── src/
│   │   ├── api/                # API service layer
│   │   ├── components/         # React components
│   │   ├── context/            # Global state management
│   │   ├── utils/              # Validation and formatting
│   │   ├── styles/             # CSS styles
│   │   ├── App.jsx             # Root component
│   │   └── main.jsx            # Entry point
│   ├── package.json            # Frontend dependencies
│   └── vite.config.js          # Vite configuration
│
└── README.md                   # This file
```

## Prerequisites

- **Node.js** v16 or higher
- **npm** v7 or higher (comes with Node.js)

Check your versions:
```bash
node --version
npm --version
```

## Installation

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

### 2. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

## Running the Application

### Start the Backend (Terminal 1)

```bash
cd backend
npm start
```

The backend server will start on **http://localhost:5000**

You should see:
```
Team Task Board API Server
Server is running on port 5000
API Documentation available at http://localhost:5000
```

### Start the Frontend (Terminal 2)

Open a new terminal and run:

```bash
cd frontend
npm run dev
```

The frontend dev server will start on **http://localhost:3000**

You should see:
```
  VITE v5.x.x  ready in x ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

### Access the Application

Open your browser and navigate to:
**http://localhost:3000**

## API Endpoints

The backend provides the following REST API endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks (optional filters: `?status=todo`) |
| GET | `/api/tasks/:id` | Get single task by ID |
| POST | `/api/tasks` | Create new task |
| PUT | `/api/tasks/:id` | Update existing task |
| DELETE | `/api/tasks/:id` | Delete task |
| PATCH | `/api/tasks/:id/move` | Move task to different status |

### Example API Requests

**Create a task:**
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Build new feature",
    "description": "Implement user authentication",
    "priority": "High",
    "assignee": "John Doe",
    "due_date": "2026-01-20"
  }'
```

**Get all tasks:**
```bash
curl http://localhost:5000/api/tasks
```

**Filter tasks by status:**
```bash
curl http://localhost:5000/api/tasks?status=todo
```

**Move a task:**
```bash
curl -X PATCH http://localhost:5000/api/tasks/1/move \
  -H "Content-Type: application/json" \
  -d '{"status": "in-progress"}'
```

## Testing

### Run Backend E2E Tests

The backend includes an automated test suite that verifies all API endpoints:

```bash
cd backend
node test-e2e.js
```

Expected output:
```
╔═══════════════════════════════════════════════════════╗
║     TEAM TASK BOARD - END-TO-END API TESTS            ║
╚═══════════════════════════════════════════════════════╝

TEST 1: GET /api/tasks - Get all tasks
✓ PASS - Status: 200, Count: 0

[... additional tests ...]

╔═══════════════════════════════════════════════════════╗
║                    TEST SUMMARY                         ║
╚═══════════════════════════════════════════════════════╝
  Total Tests: 9
  Passed: 9
  Failed: 0
  Success Rate: 100.0%

✓ ALL TESTS PASSED!
```

## Database

The application uses SQLite for data persistence. The database file is located at:

```
backend/database/tasks.db
```

### Database Schema

**Table: `tasks`**

| Column | Type | Constraints |
|--------|------|-------------|
| id | INTEGER | PRIMARY KEY, AUTOINCREMENT |
| title | TEXT | NOT NULL, max 100 chars |
| description | TEXT | nullable |
| priority | TEXT | NOT NULL, DEFAULT 'Medium' |
| assignee | TEXT | nullable, max 100 chars |
| due_date | TEXT | nullable |
| status | TEXT | NOT NULL, DEFAULT 'todo' |
| created_at | TEXT | NOT NULL |
| updated_at | TEXT | NOT NULL |

### Reset the Database

To delete all tasks and start fresh:

```bash
cd backend/database
rm tasks.db
# Then restart the backend server - it will recreate the database
```

## Configuration

### Backend Port Configuration

The backend runs on port **5000** by default. To change:

**Option 1: Environment Variable**
```bash
PORT=3001 npm start
```

**Option 2: Edit `backend/server.js`**
```javascript
const PORT = process.env.PORT || 5000; // Change 5000 to desired port
```

If you change the backend port, update the frontend API base URL in `frontend/src/api/tasksService.js`:

```javascript
const API_BASE = 'http://localhost:YOUR_PORT/api/tasks';
```

### Frontend Port Configuration

The frontend runs on port **3000** by default (configured in `vite.config.js`).

## Troubleshooting

### Port Already in Use

**Error:** `Error: listen EADDRINUSE: address already in use :::5000`

**Solution 1:** Kill the process using the port
```bash
# Windows (PowerShell)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:5000 | xargs kill -9
```

**Solution 2:** Use a different port
```bash
PORT=5001 npm start
```

### Frontend Can't Connect to Backend

**Symptom:** API calls fail with network errors

**Check:**
1. Backend is running on correct port
2. `API_BASE` in `frontend/src/api/tasksService.js` matches backend port
3. CORS is enabled (should be by default in `backend/server.js`)

### Module Not Found Errors

**Solution:** Reinstall dependencies
```bash
cd backend
rm -rf node_modules package-lock.json
npm install

cd ../frontend
rm -rf node_modules package-lock.json
npm install
```

## Development

### Backend Development

- Entry point: `backend/server.js`
- Routes: `backend/routes/tasks.js`
- Controllers: `backend/controllers/taskController.js`
- Validation: `backend/middleware/validation.js`
- Database: `backend/database/db.js`

### Frontend Development

- Entry point: `frontend/src/main.jsx`
- Root component: `frontend/src/App.jsx`
- API service: `frontend/src/api/tasksService.js`
- State management: `frontend/src/context/TaskContext.jsx`
- Components: `frontend/src/components/`

### Adding New Features

1. **New API endpoint:**
   - Add route in `backend/routes/tasks.js`
   - Add controller function in `backend/controllers/taskController.js`
   - Add validation in `backend/middleware/validation.js` (if needed)

2. **New UI component:**
   - Create component in `frontend/src/components/`
   - Add styles in `frontend/src/components/ComponentName.css`
   - Import and use in parent component

## License

MIT

## Author

Built with planning-with-files methodology
