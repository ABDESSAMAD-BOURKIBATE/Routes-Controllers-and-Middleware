# Daily Challenge: User Management API

A user management REST API built with Express.js, bcrypt password hashing, and JSON file storage. The project also includes registration and login forms that interact with the API.

## Features

- Register new users with hashed passwords stored in `data/users.json`.
- Login by validating the stored password hash.
- List all registered users.
- Retrieve and update a user by ID.
- HTML registration and login forms with client-side validation and disabled submit buttons until all required inputs are filled.

## Project Structure

```text
.
├── app.js
├── controllers
│   └── userController.js
├── data
│   └── users.json
├── middleware
│   └── errorHandler.js
├── public
│   ├── login.html
│   ├── register.html
│   └── styles.css
├── routes
│   └── userRoutes.js
├── utils
│   ├── httpError.js
│   └── userStore.js
└── package.json
```

## Getting Started

1. Install dependencies:

  ```bash
   npm install
   ```

1. Start the server:

  ```bash
   npm run dev
   # or
   npm start
   ```

1. Open the forms in your browser:

   - Registration: [http://localhost:4000/register.html](http://localhost:4000/register.html)
   - Login: [http://localhost:4000/login.html](http://localhost:4000/login.html)

## API Endpoints

| Method | Route            | Description                     |
| ------ | ---------------- | ------------------------------- |
| POST   | `/api/register`  | Register a new user             |
| POST   | `/api/login`     | Authenticate an existing user   |
| GET    | `/api/users`     | Retrieve all users              |
| GET    | `/api/users/:id` | Retrieve a single user by ID    |
| PUT    | `/api/users/:id` | Update an existing user by ID   |

### Request and Response Examples

#### Register

```http
POST /api/register
Content-Type: application/json

{
  "firstName": "Ada",
  "lastName": "Lovelace",
  "email": "ada@example.com",
  "username": "ada",
  "password": "SuperSecret123"
}
```

Successful response (201):

```json
{
  "message": "User registered successfully.",
  "user": {
    "id": "...",
    "firstName": "Ada",
    "lastName": "Lovelace",
    "email": "ada@example.com",
    "username": "ada",
    "createdAt": "2025-11-07T00:00:00.000Z",
    "updatedAt": "2025-11-07T00:00:00.000Z"
  }
}
```

#### Login

```http
POST /api/login
Content-Type: application/json

{
  "username": "ada",
  "password": "SuperSecret123"
}
```

Successful response (200):

```json
{
  "message": "Login successful.",
  "user": {
    "id": "...",
    "firstName": "Ada",
    "lastName": "Lovelace",
    "email": "ada@example.com",
    "username": "ada",
    "createdAt": "2025-11-07T00:00:00.000Z",
    "updatedAt": "2025-11-07T00:00:00.000Z"
  }
}
```

Failed authentication returns a descriptive error message with `401 Unauthorized`.

## Error Handling

- Validation errors return `400 Bad Request` with a descriptive message.
- Duplicate usernames or emails return `409 Conflict`.
- Nonexistent user IDs return `404 Not Found`.
- File system errors return `500 Internal Server Error`.

## Testing

You can use Postman, curl, or the provided HTML forms to exercise every route. Example curl commands:

```bash
curl -X POST http://localhost:4000/api/register \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Jane","lastName":"Doe","email":"jane@example.com","username":"jane","password":"Password123"}'

curl -X POST http://localhost:4000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"jane","password":"Password123"}'

curl http://localhost:4000/api/users
```

## Notes

- Passwords are never returned in responses; only metadata is shared.
- The JSON file storage approach is suitable for demos and small projects. For production, use a database.
- Update requests accept any subset of supported fields. Provide the fields you want to change in the request body.
