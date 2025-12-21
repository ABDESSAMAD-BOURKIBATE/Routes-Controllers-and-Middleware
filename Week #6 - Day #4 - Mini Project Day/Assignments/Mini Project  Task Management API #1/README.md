# Task Management API

RESTful Task Management API built with Express.js and JSON file storage.

## Features

- CRUD operations for tasks stored in `src/data/tasks.json`
- Input validation for create and update requests
- Graceful error handling for file and routing issues
- Lightweight persistence without a database dependency

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

   The API listens on `http://localhost:4000` by default.

## Available Scripts

- `npm start` – start the server with Node.js
- `npm run dev` – run the server with Nodemon for live reloads

## API Endpoints

| Method | Endpoint     | Description              |
| ------ | ------------ | ------------------------ |
| GET    | `/tasks`     | List all tasks           |
| GET    | `/tasks/:id` | Get a task by ID         |
| POST   | `/tasks`     | Create a new task        |
| PUT    | `/tasks/:id` | Update an existing task  |
| DELETE | `/tasks/:id` | Remove a task by ID      |

### Sample Task Object

```json
{
  "id": "c2c0d1a0-4ca0-4a68-84d6-3f5eed06af04",
  "title": "Plan sprint demo",
  "description": "Gather accomplishments and updates",
  "status": "pending",
  "dueDate": "2025-11-15T09:00:00.000Z",
  "createdAt": "2025-11-07T09:30:10.000Z",
  "updatedAt": "2025-11-07T09:30:10.000Z"
}
```

## Validation Rules

- `title` – required, non-empty string
- `description` – optional string
- `status` – optional, accepts `pending`, `in-progress`, `completed`
- `dueDate` – optional ISO date string or `null`

## Testing the API

Use Postman, Insomnia, or `curl` for requests. Example:

```bash
curl -X POST http://localhost:4000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Write documentation", "status": "in-progress"}'
```

The tasks persist in `src/data/tasks.json`. Commit the file if you want to retain sample data.
