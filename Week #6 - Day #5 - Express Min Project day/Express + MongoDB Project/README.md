# Express + MongoDB Modular CRUD API

A modular REST API using Express, MongoDB (Mongoose), JWT authentication, role-based authorization, and Node import maps for clean aliasing.

## Features

- Modular architecture with `auth` and `projects` modules
- User registration & login with JWT issuance
- Role-based access (admin vs member)
- Members can only manage their own projects; admins can manage all
- CRUD operations for projects
- Import alias `#@/` using Node import maps
- ES Modules (`type: module`)

## Project Structure

```text
src/
  main.js
  databases/
    connect-mongo.js
  routes/
    index.js
  middlewares/
    auth.js
    roles.js
  modules/
    auth/
      model/
        index.js
      services/
        index.js
      index.js
    projects/
      model/
        index.js
      services/
        index.js
      index.js
```

## Environment Setup

Copy `.env.example` to `.env` and adjust values:

```env
MONGO_URL=mongodb://127.0.0.1:27017/express_modular_api
PORT=4003
JWT_SECRET=change_me_super_secret
```

## Install & Run

```bash
npm install
npm run dev
# or
npm start
```

Server will start on `http://localhost:4003` (or your chosen PORT).

## Endpoints

### Auth

| Method | Path | Description |
|--------|------|-------------|
| POST | /auth/register | Register a new user (email, password, optional role) |
| POST | /auth/login | Login and receive JWT token |

### Projects (Authenticated)

| Method | Path | Description |
|--------|------|-------------|
| POST | /projects | Create a project (name, description?, status?) |
| GET | /projects | List projects (admin: all, member: own) |
| GET | /projects/:id | Get single project if allowed |
| PUT | /projects/:id | Update project (only owner or admin) |
| DELETE | /projects/:id | Delete project (only owner or admin) |

## Authentication

Include `Authorization: Bearer <token>` header for all project routes.
Token payload contains `sub` (user id) and `role`.

## Roles

- `member`: can only CRUD projects they own.
- `admin`: can CRUD any project.

## Example Workflow (curl)

```bash
# Register a member
curl -s -X POST http://localhost:4003/auth/register \
  -H 'Content-Type: application/json' \
  -d '{"email":"user1@example.com","password":"Password123"}'

# Register an admin
curl -s -X POST http://localhost:4003/auth/register \
  -H 'Content-Type: application/json' \
  -d '{"email":"admin@example.com","password":"AdminPass123","role":"admin"}'

# Login as member
MEMBER_TOKEN=$(curl -s -X POST http://localhost:4003/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"user1@example.com","password":"Password123"}' | jq -r '.token')

# Create project as member
curl -s -X POST http://localhost:4003/projects \
  -H "Authorization: Bearer $MEMBER_TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"name":"Website Redesign","description":"Landing page overhaul"}'

# List member projects
curl -s -H "Authorization: Bearer $MEMBER_TOKEN" http://localhost:4003/projects
```

## Error Responses

Errors return JSON with an appropriate HTTP status:

```json
{ "message": "Invalid credentials" }
```

Common statuses: `400` validation, `401` unauthorized, `403` forbidden, `404` not found.

## External Requirements to Run

1. Install & run MongoDB locally or use a cloud provider (e.g. MongoDB Atlas). Adjust `MONGO_URL` accordingly.
2. Create `.env` file from `.env.example` with real `JWT_SECRET`.
3. (Optional) Install `jq` for parsing curl responses in examples.

## Next Enhancements (Optional)

- Pagination for project listing
- Refresh tokens & logout flow
- Password reset functionality
- Additional resource modules (tasks, comments)
- Centralized validation with a schema library (e.g. zod or joi)

## License

MIT
