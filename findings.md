# Findings & Decisions
<!--
  WHAT: Your knowledge base for the task. Stores everything you discover and decide.
  WHY: Context windows are limited. This file is your "external memory" - persistent and unlimited.
  WHEN: Update after ANY discovery, especially after 2 view/browser/search operations (2-Action Rule).
-->

## Requirements
<!--
  WHAT: What the user asked for, broken down into specific requirements.
  WHY: Keeps requirements visible so you don't forget what you're building.
  WHEN: Fill this in during Phase 1 (Requirements & Discovery).
-->

### Technology Stack (LOCKED)
- **Frontend:** React
- **Backend:** Node.js with Express
- **Database:** SQLite

### In-Scope Features (LOCKED)

#### Core Functionality
- **Kanban-style Board:** Three default columns (To Do, In Progress, Done)
- **Task CRUD Operations:**
  - Create new tasks
  - View all tasks
  - Update existing tasks
  - Delete tasks
- **Task Movement:** Move tasks between columns via drag-and-drop or button clicks
- **Task Data Fields:**
  - Title (required, max 100 chars)
  - Description (optional, text area)
  - Priority (Low, Medium, High)
  - Assignee (optional, text field)
  - Due Date (optional, date picker)
- **Data Persistence:** All tasks saved to SQLite database

#### User Interface
- **Responsive Design:** Works on desktop and tablet viewports
- **Visual Task Cards:** Display task title, priority, assignee, due date
- **Column Headers:** Show column name and task count
- **Create Task Form:** Modal or inline form with all fields
- **Edit Task Form:** Pre-populated with existing task data
- **Delete Confirmation:** Confirmation dialog before task deletion

#### API
- **RESTful Endpoints:** GET, POST, PUT, DELETE for tasks
- **JSON Request/Response:** Standard JSON format for all API communication
- **Error Responses:** Appropriate HTTP status codes with error messages

### Out-of-Scope Items (LOCKED)
- User authentication and login
- User registration/management
- Multiple boards or projects
- Real-time updates (WebSockets, Server-Sent Events)
- File attachments to tasks
- Comments/discussion on tasks
- Activity history or audit logs
- Email notifications
- Role-based permissions
- Tags/labels on tasks
- Search functionality
- Advanced filtering
- Export/import data
- Mobile native apps
- Dark mode theme

### Assumptions (LOCKED)

#### Functional Assumptions
- **Single-User Application:** No authentication required; one user accesses the board
- **Single Board:** Only one task board exists (not multiple projects/boards)
- **Default Columns:** Board starts with three fixed columns (To Do, In Progress, Done)
- **Column Management:** Columns are pre-configured; no custom column creation/editing
- **Task Ownership:** Assignee is a text field (no user lookup/validation)

#### Non-Functional Assumptions
- **Deployment:** Local development environment (client runs both frontend and backend)
- **Browser Support:** Modern browsers (Chrome 90+, Firefox 88+, Edge 90+, Safari 14+)
- **Data Volume:** SQLite suitable for expected scale (< 10,000 tasks)
- **Network:** Frontend and backend run on same machine (localhost)
- **Concurrent Users:** Single user (no multi-user conflict handling needed)

#### Non-Functional Requirements
| Category | Requirement |
|----------|-------------|
| **Performance** | API response time < 200ms for CRUD operations |
| **Performance** | Initial page load < 2 seconds |
| **Usability** | Intuitive drag-and-drop or click-to-move interface |
| **Reliability** | Data persists between application restarts |
| **Maintainability** | Clean separation of frontend/backend code |
| **Quality** | Input validation on both client and server |
| **Quality** | User-friendly error messages for all failure scenarios |

## System Architecture
<!--
  WHAT: High-level design of how the application components interact.
  WHY: Defines separation of concerns and communication patterns before implementation.
  WHEN: Created during Phase 2 (Architecture & Design).
-->

### Architecture Overview
```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │                    FRONTEND (React)                      │    │
│  │  Port: 3000 (default) | Development: Vite               │    │
│  ├─────────────────────────────────────────────────────────┤    │
│  │                                                           │    │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │    │
│  │  │   App /      │  │   API        │  │   UI         │  │    │
│  │  │   Router     │──│   Service    │──│   Components │  │    │
│  │  └──────────────┘  └──────────────┘  └──────────────┘  │    │
│  │                                                           │    │
│  │  State: React useState + Context                         │    │
│  │  HTTP Client: fetch (native) or axios                    │    │
│  └─────────────────────────────────────────────────────────┘    │
│                              │                                  │
│                              │ HTTP/JSON                        │
│                              │ REST API                         │
│                              ▼                                  │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │                   BACKEND (Node/Express)                 │    │
│  │  Port: 3001 (default)                                    │    │
│  ├─────────────────────────────────────────────────────────┤    │
│  │                                                           │    │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │    │
│  │  │   Routes     │──│  Controllers │──│ Middleware   │  │    │
│  │  └──────────────┘  └──────────────┘  └──────────────┘  │    │
│  │                                                           │    │
│  │  ┌──────────────┐  ┌──────────────┐                     │    │
│  │  │  Validation  │  │   Error      │                     │    │
│  │  │  Middleware  │  │   Handler    │                     │    │
│  │  └──────────────┘  └──────────────┘                     │    │
│  └─────────────────────────────────────────────────────────┘    │
│                              │                                  │
│                              │ SQL Queries                      │
│                              ▼                                  │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │                  DATABASE (SQLite)                       │    │
│  │  File: ./database/tasks.db                              │    │
│  ├─────────────────────────────────────────────────────────┤    │
│  │  Table: tasks                                            │    │
│  │  - id (INTEGER PRIMARY KEY)                              │    │
│  │  - title (TEXT NOT NULL)                                 │    │
│  │  - description (TEXT)                                    │    │
│  │  - priority (TEXT) - 'Low'/'Medium'/'High'               │    │
│  │  - assignee (TEXT)                                       │    │
│  │  - due_date (TEXT) - ISO date string                     │    │
│  │  - status (TEXT) - 'todo'/'in-progress'/'done'           │    │
│  │  - created_at (TEXT) - ISO timestamp                     │    │
│  │  - updated_at (TEXT) - ISO timestamp                     │    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

### Frontend Responsibilities
| Area | Responsibility |
|------|----------------|
| **User Interface** | Render all visual components (Board, Columns, Task Cards, Forms) |
| **State Management** | Manage local component state using React hooks (useState, useContext) |
| **User Input** | Capture and validate user input before sending to backend |
| **API Communication** | Make HTTP requests to backend REST endpoints |
| **Data Transformation** | Format data for display (dates, priorities) and for API submission |
| **Error Display** | Show user-friendly error messages from API responses |
| **Routing** | Handle client-side routing (if multiple views) |
| **Drag & Drop** | Implement task movement between columns (using react-dnd or similar) |

### Backend Responsibilities
| Area | Responsibility |
|------|----------------|
| **API Server** | Host REST API endpoints on configured port |
| **Request Routing** | Route incoming HTTP requests to appropriate controllers |
| **Input Validation** | Validate request data (title required, field lengths, enum values) |
| **Business Logic** | Enforce data rules and constraints |
| **Database Operations** | Execute SQL queries (CRUD operations) |
| **Error Handling** | Return appropriate HTTP status codes and error messages |
| **CORS Configuration** | Enable cross-origin requests from frontend |
| **Response Formatting** | Return consistent JSON response structure |

### Database Responsibilities
| Area | Responsibility |
|------|----------------|
| **Data Storage** | Persist all task data in SQLite file |
| **Data Integrity** | Enforce schema constraints (NOT NULL, PRIMARY KEY) |
| **Query Execution** | Execute SQL queries and return results |
| **Transaction Management** | Ensure atomic operations (all-or-nothing) |
| **Data Persistence** | Maintain data between application restarts |

### Component Communication Patterns

#### Frontend → Backend (HTTP/REST)
```
Frontend Component
       │
       │ fetch('http://localhost:3001/api/tasks', {
       │   method: 'POST',
       │   headers: { 'Content-Type': 'application/json' },
       │   body: JSON.stringify(taskData)
       │ })
       ▼
Backend API Endpoint
       │
       │ Validate request → Process → Return response
       ▼
Frontend receives JSON response
       │
       │ Update local state → Re-render UI
```

**Request Flow:**
1. User action triggers event handler
2. Component validates input locally
3. API service layer constructs HTTP request
4. Backend receives request at route
5. Middleware validates and processes
6. Controller executes database operation
7. Response sent back as JSON
8. Frontend updates state and UI

#### Backend → Database (SQL)
```
Backend Controller
       │
       │ db.prepare('SELECT * FROM tasks WHERE status = ?')
       │ db.all('todo', (err, rows) => { ... })
       ▼
SQLite Database
       │
       │ Execute query → Return rows
       ▼
Backend processes results
       │
       │ Format as JSON → Send HTTP response
```

**Data Flow:**
1. Backend receives validated HTTP request
2. Controller prepares SQL query (parameterized)
3. Database executes query and returns results
4. Backend formats results as JSON
5. HTTP response sent to frontend

#### State Synchronization Pattern
```
┌──────────────────────────────────────────────────────────────┐
│                    STATE SYNC STRATEGY                        │
├──────────────────────────────────────────────────────────────┤
│                                                                │
│  1. INITIAL LOAD:                                             │
│     Frontend mounts → Fetch all tasks → Populate state        │
│                                                                │
│  2. CREATE:                                                    │
│     Form submit → POST to API → On success: refresh tasks     │
│                                                                │
│  3. UPDATE:                                                    │
│     Edit submit → PUT to API → On success: update local state │
│                                                                │
│  4. DELETE:                                                    │
│     Confirm → DELETE to API → On success: remove from state   │
│                                                                │
│  5. MOVE TASK:                                                 │
│     Drop/column click → PUT status update → Update state      │
│                                                                │
│  NOTE: No real-time updates (WebSockets out of scope)         │
│        Each action triggers explicit API call                 │
└──────────────────────────────────────────────────────────────┘
```

### Communication Protocol Summary

| Layer | Protocol | Format | Notes |
|-------|----------|--------|-------|
| **User → Frontend** | DOM Events | N/A | Click, drag, form submit |
| **Frontend → Backend** | HTTP/1.1 | JSON | REST API, port 3001 |
| **Backend → Database** | SQLite3 C API | SQL | Direct file access |
| **Backend → Frontend** | HTTP Response | JSON | Status codes + data/errors |

### Error Handling Strategy

```
┌─────────────────────────────────────────────────────────────┐
│                    ERROR HANDLING FLOW                       │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  FRONTEND VALIDATION (First Line of Defense)                │
│  ├─ Required fields check                                   │
│  ├─ Length validation (title ≤ 100 chars)                   │
│  ├─ Enum validation (priority values)                       │
│  └─ Show inline errors before API call                     │
│                         │                                    │
│                         ▼ (if valid)                         │
│                                                              │
│  BACKEND VALIDATION (Second Line of Defense)                │
│  ├─ Schema validation middleware                            │
│  ├─ Business rules enforcement                              │
│  └─ Return 400 with error details if invalid               │
│                         │                                    │
│                         ▼ (if valid)                         │
│                                                              │
│  DATABASE CONSTRAINTS (Final Line of Defense)               │
│  ├─ NOT NULL, PRIMARY KEY enforced                          │
│  └─ Return 500 if constraint violation occurs               │
│                         │                                    │
│                         ▼                                    │
│                                                              │
│  ERROR RESPONSE TO FRONTEND                                  │
│  ├─ HTTP status code (400, 404, 500)                        │
│  ├─ JSON body: { error: "message" }                         │
│  └─ Frontend displays user-friendly message                 │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### Architectural Principles
| Principle | Application |
|-----------|-------------|
| **Separation of Concerns** | Frontend (UI), Backend (API), Database (storage) are independent |
| **Single Responsibility** | Each component/module has one clear purpose |
| **Stateless Backend** | No session storage; each request contains all needed data |
| **RESTful Design** | Resources (tasks) accessed via standard HTTP verbs |
| **Defensive Programming** | Validation at multiple layers (client, server, database) |
| **Fail Fast** | Validate early; return errors immediately with clear messages |

## Database Schema (LOCKED)
<!--
  WHAT: Complete database schema definition for SQLite.
  WHY: Defines data structure, constraints, and relationships before implementation.
  WHEN: Finalized during Phase 2 (Architecture & Design).
-->

### Database File
| Property | Value |
|----------|-------|
| **Filename** | `tasks.db` |
| **Location** | `./database/tasks.db` (relative to backend root) |
| **Format** | SQLite3 |
| **Encoding** | UTF-8 |

### Tables

#### `tasks` Table
```sql
CREATE TABLE tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL CHECK(length(title) <= 100),
    description TEXT,
    priority TEXT NOT NULL DEFAULT 'Medium' CHECK(priority IN ('Low', 'Medium', 'High')),
    assignee TEXT CHECK(length(assignee) <= 100),
    due_date TEXT,
    status TEXT NOT NULL DEFAULT 'todo' CHECK(status IN ('todo', 'in-progress', 'done')),
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
```

**Column Specifications:**

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | INTEGER | PRIMARY KEY, AUTOINCREMENT | Unique task identifier |
| `title` | TEXT | NOT NULL, max 100 chars | Task title (required) |
| `description` | TEXT | nullable | Detailed task description |
| `priority` | TEXT | NOT NULL, DEFAULT 'Medium', enum: 'Low'/'Medium'/'High' | Task priority level |
| `assignee` | TEXT | nullable, max 100 chars | Person assigned to task |
| `due_date` | TEXT | nullable | ISO 8601 date string (YYYY-MM-DD) |
| `status` | TEXT | NOT NULL, DEFAULT 'todo', enum: 'todo'/'in-progress'/'done' | Column/task status |
| `created_at` | TEXT | NOT NULL, DEFAULT now() | ISO 8601 timestamp |
| `updated_at` | TEXT | NOT NULL, DEFAULT now() | ISO 8601 timestamp |

### Indexes
```sql
-- Index for faster queries by status (column filtering)
CREATE INDEX idx_tasks_status ON tasks(status);

-- Index for due date queries
CREATE INDEX idx_tasks_due_date ON tasks(due_date);

-- Index for priority filtering
CREATE INDEX idx_tasks_priority ON tasks(priority);
```

### Database Design Decisions
| Decision | Rationale |
|----------|-----------|
| Single table | Simple app; no relationships needed (no users, no multiple boards) |
| TEXT for dates | ISO 8601 strings are sortable and timezone-independent |
| CHECK constraints | Enforce enum values at database level |
| AUTOINCREMENT id | Simple unique identifier without external dependencies |
| Indexes on status, due_date, priority | Optimizes common query patterns (filtering by column, sorting by date) |
| No foreign keys | No related tables in this simple design |

### Database Initialization
```javascript
// Database initialization logic (to be implemented in Phase 3)
const dbPath = path.join(__dirname, 'database', 'tasks.db');
const db = new sqlite3.Database(dbPath);

// Create table if not exists
db.run(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL CHECK(length(title) <= 100),
    description TEXT,
    priority TEXT NOT NULL DEFAULT 'Medium' CHECK(priority IN ('Low', 'Medium', 'High')),
    assignee TEXT CHECK(length(assignee) <= 100),
    due_date TEXT,
    status TEXT NOT NULL DEFAULT 'todo' CHECK(status IN ('todo', 'in-progress', 'done')),
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  )
`);

// Create indexes
db.run('CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status)');
db.run('CREATE INDEX IF NOT EXISTS idx_tasks_due_date ON tasks(due_date)');
db.run('CREATE INDEX IF NOT EXISTS idx_tasks_priority ON tasks(priority)');
```

## REST API Endpoints (LOCKED)
<!--
  WHAT: Complete REST API specification for all endpoints.
  WHY: Defines the contract between frontend and backend before implementation.
  WHEN: Finalized during Phase 2 (Architecture & Design).
-->

### Base URL
```
http://localhost:3001/api
```

### Endpoints Overview

| Method | Endpoint | Description | Request Body | Response |
|--------|----------|-------------|--------------|----------|
| GET | `/tasks` | Get all tasks | None | Array of tasks |
| GET | `/tasks/:id` | Get single task by ID | None | Single task |
| POST | `/tasks` | Create new task | Task object (without id) | Created task with id |
| PUT | `/tasks/:id` | Update existing task | Task object (partial or full) | Updated task |
| DELETE | `/tasks/:id` | Delete task by ID | None | Success confirmation |
| PATCH | `/tasks/:id/move` | Move task to different status | `{ status: 'new-status' }` | Updated task |

### Detailed Endpoint Specifications

#### 1. GET /tasks - Get All Tasks
**Purpose:** Retrieve all tasks, optionally filtered

**Request:**
```http
GET /api/tasks
```

**Query Parameters (Optional):**
| Parameter | Type | Example | Description |
|-----------|------|---------|-------------|
| `status` | string | `?status=todo` | Filter by column status |
| `priority` | string | `?priority=High` | Filter by priority |
| `assignee` | string | `?assignee=John` | Filter by assignee |

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Design homepage",
      "description": "Create mockups for the new homepage",
      "priority": "High",
      "assignee": "Alice",
      "due_date": "2026-01-20",
      "status": "todo",
      "created_at": "2026-01-14T10:30:00.000Z",
      "updated_at": "2026-01-14T10:30:00.000Z"
    },
    {
      "id": 2,
      "title": "Fix login bug",
      "description": null,
      "priority": "Medium",
      "assignee": "Bob",
      "due_date": null,
      "status": "in-progress",
      "created_at": "2026-01-14T11:00:00.000Z",
      "updated_at": "2026-01-14T12:30:00.000Z"
    }
  ],
  "count": 2
}
```

**Error Response (500 Internal Server Error):**
```json
{
  "success": false,
  "error": "Failed to retrieve tasks"
}
```

---

#### 2. GET /tasks/:id - Get Single Task
**Purpose:** Retrieve a specific task by ID

**Request:**
```http
GET /api/tasks/1
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Design homepage",
    "description": "Create mockups for the new homepage",
    "priority": "High",
    "assignee": "Alice",
    "due_date": "2026-01-20",
    "status": "todo",
    "created_at": "2026-01-14T10:30:00.000Z",
    "updated_at": "2026-01-14T10:30:00.000Z"
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "error": "Task not found"
}
```

---

#### 3. POST /tasks - Create Task
**Purpose:** Create a new task

**Request:**
```http
POST /api/tasks
Content-Type: application/json

{
  "title": "Design homepage",
  "description": "Create mockups for the new homepage",
  "priority": "High",
  "assignee": "Alice",
  "due_date": "2026-01-20"
}
```

**Request Body Schema:**
| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| `title` | string | Yes | Max 100 characters |
| `description` | string | No | Any text |
| `priority` | string | No | Must be 'Low', 'Medium', or 'High'. Default: 'Medium' |
| `assignee` | string | No | Max 100 characters |
| `due_date` | string | No | ISO 8601 date format (YYYY-MM-DD) |
| `status` | string | No | Auto-defaults to 'todo' |

**Success Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Design homepage",
    "description": "Create mockups for the new homepage",
    "priority": "High",
    "assignee": "Alice",
    "due_date": "2026-01-20",
    "status": "todo",
    "created_at": "2026-01-14T10:30:00.000Z",
    "updated_at": "2026-01-14T10:30:00.000Z"
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "error": "Title is required and must not exceed 100 characters"
}
```

---

#### 4. PUT /tasks/:id - Update Task
**Purpose:** Update an existing task (full or partial update)

**Request:**
```http
PUT /api/tasks/1
Content-Type: application/json

{
  "title": "Design homepage (updated)",
  "priority": "Medium",
  "status": "in-progress"
}
```

**Request Body Schema:** Same as POST, all fields optional except at least one field must be provided

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Design homepage (updated)",
    "description": "Create mockups for the new homepage",
    "priority": "Medium",
    "assignee": "Alice",
    "due_date": "2026-01-20",
    "status": "in-progress",
    "created_at": "2026-01-14T10:30:00.000Z",
    "updated_at": "2026-01-14T14:15:00.000Z"
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "error": "Task not found"
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "error": "Invalid priority value. Must be 'Low', 'Medium', or 'High'"
}
```

---

#### 5. DELETE /tasks/:id - Delete Task
**Purpose:** Delete a task by ID

**Request:**
```http
DELETE /api/tasks/1
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Task deleted successfully",
  "data": {
    "id": 1
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "error": "Task not found"
}
```

---

#### 6. PATCH /tasks/:id/move - Move Task to Different Status
**Purpose:** Move a task to a different column (status change convenience endpoint)

**Request:**
```http
PATCH /api/tasks/1/move
Content-Type: application/json

{
  "status": "done"
}
```

**Request Body Schema:**
| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| `status` | string | Yes | Must be 'todo', 'in-progress', or 'done' |

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Design homepage",
    "description": "Create mockups for the new homepage",
    "priority": "High",
    "assignee": "Alice",
    "due_date": "2026-01-20",
    "status": "done",
    "created_at": "2026-01-14T10:30:00.000Z",
    "updated_at": "2026-01-14T15:45:00.000Z"
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "error": "Task not found"
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "error": "Invalid status. Must be 'todo', 'in-progress', or 'done'"
}
```

### API Design Decisions
| Decision | Rationale |
|----------|-----------|
| RESTful design | Standard, predictable API structure |
| Consistent response format | `{ success: boolean, data: any, error?: string }` |
| Separate PATCH /move endpoint | Semantic clarity for common drag-drop action |
| Query parameters for filtering | Optional filtering without separate endpoints |
| ISO 8601 timestamps | Standard format, sortable, timezone-aware |
| HTTP status codes | Proper semantic status codes (200, 201, 400, 404, 500) |
| `id` in URL for single-resource ops | RESTful resource identification |

## React Component Structure (LOCKED)
<!--
  WHAT: Complete React component hierarchy and organization.
  WHY: Defines frontend structure before implementation, ensures organized codebase.
  WHEN: Finalized during Phase 2 (Architecture & Design).
-->

### Project Structure
```
frontend/
├── index.html              # Entry HTML
├── package.json            # Dependencies
├── vite.config.js          # Vite configuration
├── public/                 # Static assets
└── src/
    ├── main.jsx            # Application entry point
    ├── App.jsx             # Root component
    ├── api/
    │   └── tasksService.js # API communication layer
    ├── components/
    │   ├── Board.jsx       # Main board container
    │   ├── Column.jsx      # Individual column
    │   ├── TaskCard.jsx    # Individual task card
    │   ├── TaskForm.jsx    # Create/Edit task form
    │   ├── DeleteConfirmation.jsx # Delete confirmation modal
    │   └── ErrorMessage.jsx # Error display component
    ├── hooks/
    │   └── useTasks.js     # Custom hook for task state management
    ├── context/
    │   └── TaskContext.jsx # Global task state context
    ├── utils/
    │   ├── validation.js   # Input validation functions
    │   └── formatters.js   # Date/priority formatting
    └── styles/
        └── App.css         # Global styles
```

### Component Hierarchy
```
App (Root)
│
├── TaskContext (Provider)
│   │
│   ├── Board
│   │   │
│   │   ├── Column (To Do)
│   │   │   ├── TaskCard
│   │   │   ├── TaskCard
│   │   │   └── ...
│   │   │
│   │   ├── Column (In Progress)
│   │   │   ├── TaskCard
│   │   │   └── ...
│   │   │
│   │   └── Column (Done)
│   │       ├── TaskCard
│   │       └── ...
│   │
│   ├── TaskForm (Modal - for Create)
│   │
│   ├── TaskForm (Modal - for Edit)
│   │
│   ├── DeleteConfirmation (Modal)
│   │
│   └── ErrorMessage (Toast)
```

### Component Specifications

#### App.jsx (Root Component)
**Purpose:** Application root, routing setup, context provider wrapper

**Responsibilities:**
- Wrap app with TaskContext provider
- Configure error boundary
- Set up global styles

**State:** None (all state in context/hooks)

---

#### Board.jsx
**Purpose:** Main board container, manages three columns

**Props:** None

**State:**
- `loading: boolean` - Initial load state
- `error: string | null` - Global error state

**Responsibilities:**
- Fetch all tasks on mount
- Render three Column components
- Handle global error display
- Provide "Add Task" button

**Data Flow:**
- Uses `useTasks()` hook to access task data
- Filters tasks by status for each column
- Passes filtered tasks to Column components

---

#### Column.jsx
**Purpose:** Single Kanban column (To Do / In Progress / Done)

**Props:**
```javascript
{
  title: string,        // "To Do" | "In Progress" | "Done"
  status: string,       // "todo" | "in-progress" | "done"
  tasks: Array<Task>    // Tasks for this column
}
```

**State:**
- `isDraggingOver: boolean` - Drag hover state

**Responsibilities:**
- Display column title and task count
- Render all TaskCard components for tasks in this column
- Handle drag-drop events (drop zone)
- Calculate task count

**Events:**
- `onDrop` - Handle task dropped in column
- `onDragOver` - Allow drop
- `onDragLeave` - Remove hover state

---

#### TaskCard.jsx
**Purpose:** Display individual task information

**Props:**
```javascript
{
  task: Task,           // Task object
  onEdit: (id: number) => void,
  onDelete: (id: number) => void,
  onMove: (id: number, newStatus: string) => void
}
```

**State:**
- `isDragging: boolean` - Drag state

**Responsibilities:**
- Display task title (truncated if long)
- Display priority indicator (color-coded)
- Display assignee (if exists)
- Display due date (if exists, formatted)
- Make card draggable
- Show edit button
- Show delete button
- Show move buttons (left/right arrows)

**Visual Design:**
- Priority colors: Low (green), Medium (yellow), High (red)
- Overdue dates highlighted
- Hover effects for interactivity

---

#### TaskForm.jsx
**Purpose:** Create or Edit task form (modal dialog)

**Props:**
```javascript
{
  mode: "create" | "edit",
  task?: Task,        // Only for edit mode
  onSubmit: (data: TaskFormData) => void,
  onCancel: () => void
}
```

**State:**
```javascript
{
  title: string,
  description: string,
  priority: "Low" | "Medium" | "High",
  assignee: string,
  due_date: string
}
```

**Responsibilities:**
- Render form fields for all task properties
- Validate input on change
- Display validation errors inline
- Pre-populate fields in edit mode
- Call onSubmit on form submit
- Call onCancel on close/cancel

**Validation:**
- Title: required, max 100 chars
- Priority: must be valid enum value
- Due date: must be valid date format

---

#### DeleteConfirmation.jsx
**Purpose:** Confirmation modal before task deletion

**Props:**
```javascript
{
  task: Task,
  onConfirm: () => void,
  onCancel: () => void
}
```

**State:** None

**Responsibilities:**
- Display task title being deleted
- Show confirmation buttons (Confirm/Cancel)
- Call onConfirm when user confirms
- Call onCancel when user cancels

---

#### ErrorMessage.jsx
**Purpose:** Display error messages as toast notifications

**Props:**
```javascript
{
  message: string,
  onDismiss: () => void
}
```

**State:**
- `visible: boolean` - Animation state

**Responsibilities:**
- Display error message
- Auto-dismiss after 5 seconds
- Show dismiss button
- Animate in/out

### Custom Hooks

#### useTasks.js
**Purpose:** Encapsulate all task state management and API operations

**Returns:**
```javascript
{
  tasks: Array<Task>,
  loading: boolean,
  error: string | null,
  fetchTasks: () => Promise<void>,
  createTask: (data: TaskFormData) => Promise<Task>,
  updateTask: (id: number, data: Partial<Task>) => Promise<Task>,
  deleteTask: (id: number) => Promise<void>,
  moveTask: (id: number, status: string) => Promise<Task>,
  getTasksByStatus: (status: string) => Array<Task>
}
```

**Responsibilities:**
- Fetch all tasks on mount
- Provide CRUD operations
- Manage loading and error states
- Cache tasks in local state
- Provide filtered views by status

### Context

#### TaskContext.jsx
**Purpose:** Global task state management

**Provides:**
- Same interface as useTasks hook
- Allows any component to access task operations

**Value:**
```javascript
{
  tasks: Array<Task>,
  loading: boolean,
  error: string | null,
  fetchTasks: () => Promise<void>,
  createTask: (data: TaskFormData) => Promise<Task>,
  updateTask: (id: number, data: Partial<Task>) => Promise<Task>,
  deleteTask: (id: number) => Promise<void>,
  moveTask: (id: number, status: string) => Promise<Task>
}
```

### API Service Layer

#### tasksService.js
**Purpose:** All HTTP communication with backend API

**Functions:**
```javascript
// Base URL configuration
const API_BASE = 'http://localhost:3001/api/tasks';

// Get all tasks
getAllTasks(filters?: TaskFilters): Promise<Task[]>

// Get single task
getTaskById(id: number): Promise<Task>

// Create task
createTask(data: TaskFormData): Promise<Task>

// Update task
updateTask(id: number, data: Partial<Task>): Promise<Task>

// Delete task
deleteTask(id: number): Promise<void>

// Move task
moveTask(id: number, status: string): Promise<Task>
```

**Responsibilities:**
- Construct HTTP requests
- Handle response parsing
- Transform data formats if needed
- Handle HTTP errors
- Return typed responses

### Utilities

#### validation.js
**Purpose:** Client-side input validation functions

**Functions:**
```javascript
validateTitle(title: string): { valid: boolean, error?: string }
validatePriority(priority: string): { valid: boolean, error?: string }
validateDueDate(date: string): { valid: boolean, error?: string }
validateTaskForm(data: TaskFormData): { valid: boolean, errors: FormErrors }
```

#### formatters.js
**Purpose:** Data formatting for display

**Functions:**
```javascript
formatDate(isoString: string): string  // "2026-01-20"
formatPriority(priority: string): { label: string, color: string }
isOverdue(dueDate: string): boolean
truncateText(text: string, maxLength: number): string
```

### State Management Strategy
| Aspect | Approach |
|--------|----------|
| **Global State** | Context API for tasks |
| **Local State** | useState for form inputs, UI states |
| **Server State** | Custom hook (useTasks) with API calls |
| **Form State** | Controlled components with validation |
| **Drag State** | react-dnd or HTML5 drag-drop API |

### Component Design Decisions
| Decision | Rationale |
|----------|-----------|
| Context + Hooks pattern | Clean state management, no external library needed |
| Separate API service layer | Easy to test, mock, and modify API calls |
| Single TaskForm component | Reused for create and edit modes |
| Draggable TaskCard | Direct manipulation, intuitive UX |
| Modal dialogs | Focus user attention, prevent context loss |
| Column-based filtering | Efficient rendering, clear data flow |
| Priority color coding | Visual quick-scan information |
| Inline validation | Immediate feedback, better UX |

### Drag-and-Drop Implementation
**Decision:** Use `react-dnd` library

**Rationale:**
- Mature, well-maintained library
- HTML5 drag-drop API abstraction
- Good TypeScript support
- Familiar patterns for React developers

**Alternative (fallback):** Native HTML5 drag-drop API
- No additional dependency
- More control but more boilerplate
- Less accessibility support

**Flow:**
1. TaskCard marked as `draggable`
2. On drag start: store task ID in data transfer
3. Column marked as drop zone
4. On drop: extract task ID, call `moveTask()`
5. Backend updates status, returns updated task
6. Context updates, UI re-renders

## Research Findings
<!--
  WHAT: Key discoveries from web searches, documentation reading, or exploration.
  WHY: Multimodal content (images, browser results) doesn't persist. Write it down immediately.
  WHEN: After EVERY 2 view/browser/search operations, update this section (2-Action Rule).
-->
<!-- Key discoveries during exploration -->
-

## Technical Decisions
<!--
  WHAT: Architecture and implementation choices you've made, with reasoning.
  WHY: You'll forget why you chose a technology or approach. This table preserves that knowledge.
  WHEN: Update whenever you make a significant technical choice.
-->
<!-- Decisions made with rationale -->
| Decision | Rationale |
|----------|-----------|
| Use React | Component-based architecture, strong ecosystem, industry standard |
| Use Node/Express | JavaScript consistency across stack, minimal setup, fast development |
| Use SQLite | Serverless database, zero configuration, file-based storage, sufficient for task board |
| Single `tasks` table | Simple app; no relationships needed (no users, no multiple boards) |
| TEXT for dates in SQLite | ISO 8601 strings are sortable and timezone-independent |
| CHECK constraints on enum fields | Enforce valid values at database level |
| Separate PATCH /move endpoint | Semantic clarity for drag-drop operations |
| Context API + Hooks pattern | Clean state management without external libraries |
| react-dnd for drag-drop | Mature library with good React patterns |
| Consistent API response format | `{ success, data?, error? }` for predictable frontend handling |

## Backend Implementation Notes
<!--
  WHAT: Notes from backend implementation phase.
  WHY: Records any deviations from design or implementation details.
  WHEN: Updated during Phase 3 (Backend Implementation).
-->

### Implementation Status: COMPLETE ✓
All backend components implemented and tested successfully.

### Files Created
| File | Purpose |
|------|---------|
| `backend/server.js` | Express server with CORS, logging, error handling |
| `backend/database/db.js` | SQLite connection, table creation, helper functions |
| `backend/middleware/validation.js` | Input validation for all endpoints |
| `backend/controllers/taskController.js` | Business logic for all 6 endpoints |
| `backend/routes/tasks.js` | API route definitions |
| `backend/package.json` | Dependencies and scripts |
| `backend/database/tasks.db` | SQLite database file |

### Design Deviations: NONE
Implementation follows the design exactly:
- Database schema matches specification (9 columns, 3 indexes, CHECK constraints)
- All 6 API endpoints implemented with exact request/response formats
- Validation middleware implements all rules from design
- CORS enabled for frontend communication

### Test Results
| Endpoint | Method | Status | Notes |
|----------|--------|--------|-------|
| `/api/tasks` | GET | ✓ | Returns empty array or filtered results |
| `/api/tasks/:id` | GET | ✓ | Returns single task or 404 |
| `/api/tasks` | POST | ✓ | Creates task with auto-generated id and timestamps |
| `/api/tasks/:id` | PUT | ✓ | Partial/full updates supported |
| `/api/tasks/:id` | DELETE | ✓ | Returns confirmation |
| `/api/tasks/:id/move` | PATCH | ✓ | Updates status and updated_at |

### How to Run
```bash
cd backend
npm start
# Server runs on http://localhost:3001
# API documentation at http://localhost:3001/
```

### Port Configuration
- **Backend API:** Port 5000 (changed from 3001 due to port conflicts)
- **Database:** `backend/database/tasks.db`
- **Frontend:** Port 3000

## Frontend Implementation Notes
<!--
  WHAT: Notes from frontend implementation phase.
  WHY: Records implementation details and UI decisions.
  WHEN: Updated during Phase 4 (Frontend Implementation).
-->

### Implementation Status: COMPLETE ✓
All frontend components implemented and tested.

### Technology Stack Used
- **Build Tool:** Vite (fast HMR, optimized builds)
- **Framework:** React 18
- **State Management:** Context API + custom hooks (no external libraries)
- **HTTP Client:** Native fetch API (no axios dependency)
- **CSS:** Plain CSS (no CSS-in-JS or Tailwind)

### Files Created
| File | Purpose |
|------|---------|
| `frontend/src/api/tasksService.js` | API communication layer |
| `frontend/src/utils/validation.js` | Client-side input validation |
| `frontend/src/utils/formatters.js` | Display formatting functions |
| `frontend/src/context/TaskContext.jsx` | Global state management |
| `frontend/src/components/App.jsx` | Root component |
| `frontend/src/components/Board.jsx` | Main board container |
| `frontend/src/components/Column.jsx` | Kanban column component |
| `frontend/src/components/TaskCard.jsx` | Task card with actions |
| `frontend/src/components/TaskForm.jsx` | Create/Edit modal form |
| `frontend/src/components/DeleteConfirmation.jsx` | Delete confirmation modal |
| `frontend/src/components/ErrorMessage.jsx` | Toast notification |
| `frontend/src/styles/App.css` | Global styles |
| `frontend/src/components/*.css` | Component-specific styles (6 files) |

### UI Decisions
| Decision | Rationale |
|----------|-----------|
| Button-based task movement | Simpler than react-dnd, works without extra dependency |
| Modal dialogs for forms | Focuses user attention, prevents context loss |
| Toast notifications for errors | Non-intrusive, auto-dismiss after 5 seconds |
| Color-coded priorities | Visual quick-scan (Green=Low, Yellow=Medium, Red=High) |
| Scrollable columns | Handles many tasks without expanding page |
| Inline validation errors | Immediate feedback as user types |
| Empty state messages | Better UX than blank space |

### Component Features
- **Board:** Loading state, "Add Task" button, modal management
- **Column:** Task count header, drop zone for drag-drop (native HTML5), scrollable
- **TaskCard:** Truncated text, priority badge, assignee/due display, 4 action buttons (edit, move left/right, delete)
- **TaskForm:** Single form for create/edit, field validation, pre-population in edit mode
- **DeleteConfirmation:** Shows task title being deleted, warning message
- **ErrorMessage:** Animated slide-in, auto-dismiss, manual dismiss button

### Design Deviations from Original Plan
| Original Plan | Implementation | Reason |
|---------------|----------------|--------|
| react-dnd for drag-drop | Native HTML5 drag-drop API | Simpler, no extra dependency, sufficient for basic use |
| Separate drag-drop library | Button-based movement (←/→) | More accessible, simpler implementation |

### How to Run
```bash
# Terminal 1: Backend
cd backend
npm start
# Server runs on http://localhost:5000

# Terminal 2: Frontend
cd frontend
npm run dev
# Dev server runs on http://localhost:3000
```

### Running Status
- ✅ Backend server running on port 3001
- ✅ Frontend dev server running on port 3000
- ✅ Database has 2 test tasks
- ✅ API communication verified

## Issues Encountered
<!--
  WHAT: Problems you ran into and how you solved them.
  WHY: Similar to errors in task_plan.md, but focused on broader issues (not just code errors).
  WHEN: Document when you encounter blockers or unexpected challenges.
-->
<!-- Errors and how they were resolved -->
| Issue | Resolution |
|-------|------------|
|       |            |

## Resources
<!--
  WHAT: URLs, file paths, API references, documentation links you've found useful.
  WHY: Easy reference for later. Don't lose important links in context.
  WHEN: Add as you discover useful resources.
-->
<!-- URLs, file paths, API references -->
-

## Visual/Browser Findings
<!--
  WHAT: Information you learned from viewing images, PDFs, or browser results.
  WHY: CRITICAL - Visual/multimodal content doesn't persist in context. Must be captured as text.
  WHEN: IMMEDIATELY after viewing images or browser results. Don't wait!
-->
<!-- CRITICAL: Update after every 2 view/browser operations -->
<!-- Multimodal content must be captured as text immediately -->
-

---
<!--
  REMINDER: The 2-Action Rule
  After every 2 view/browser/search operations, you MUST update this file.
  This prevents visual information from being lost when context resets.
-->
*Update this file after every 2 view/browser/search operations*
*This prevents visual information from being lost*
