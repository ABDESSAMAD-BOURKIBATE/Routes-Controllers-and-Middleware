# Todo List API

Express and Knex based Todo List API connected to a SQLite database.

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run database migrations (creates the `tasks` table):

   ```bash
   npm run migrate
   ```

3. Start the server:

   ```bash
   npm run dev
   ```

4. The API listens on `http://localhost:3000` by default.

## Available Scripts

- `npm run dev` – start the server with hot reload via `nodemon`.
- `npm start` – start the server with Node.js.
- `npm run migrate` – apply the latest database migrations.
- `npm run rollback` – roll back the last migration batch.

## API Endpoints

Base URL: `http://localhost:3000/api/todos`

| Method | Endpoint        | Description          |
| ------ | ---------------- | -------------------- |
| POST   | `/`              | Create a new todo    |
| GET    | `/`              | Get all todos        |
| GET    | `/:id`           | Get a todo by ID     |
| PUT    | `/:id`           | Update a todo by ID  |
| DELETE | `/:id`           | Delete a todo by ID  |

### Example Payloads

Create a todo:

```json
{
   "title": "Learn Knex",
   "completed": false
}
```

Update a todo:

```json
{
   "title": "Review Express controllers",
   "completed": true
}
```

## Testing the API

Use tools like Postman, Insomnia, or `curl` to interact with the endpoints. Ensure that you send `Content-Type: application/json` headers for requests with a body.
