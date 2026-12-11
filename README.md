# To-Do List REST API

A REST API for a collaborative To-Do List application, built with Node.js, Express, and MongoDB (Mongoose).

## Project Structure

```
todo-api/
├── server.js                      # Entry point: loads env, connects DB, starts server
├── api.http                       # Pre-configured sample requests for all endpoints
├── .env.example                   # Template for environment variables
└── src/
    ├── app.js                     # Express app, middleware, route mounting
    ├── config/db.js               # MongoDB connection
    ├── models/Task.js             # Task schema
    ├── controllers/taskController.js
    ├── routes/taskRoutes.js
    └── middleware/
        ├── errorHandler.js        # 404 handler and global error handler
        └── validateObjectId.js    # Rejects malformed IDs with 400
```

## Database Setup

### 1. Install prerequisites
- Node.js 18 or later
- MongoDB, either installed locally or a free cloud cluster on MongoDB Atlas

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Copy the template and edit it:
```bash
cp .env.example .env
```

| Variable      | Description                                  | Example                                  |
|---------------|----------------------------------------------|------------------------------------------|
| `PORT`        | Port the server listens on                   | `5000`                                   |
| `NODE_ENV`    | Runtime environment                          | `development`                            |
| `MONGODB_URI` | MongoDB connection string                    | `mongodb://127.0.0.1:27017/todo_api`     |

**Option A: Local MongoDB.** Start the MongoDB service (`mongod`) and keep the default URI above. The `todo_api` database is created automatically on first write.

**Option B: MongoDB Atlas (cloud).**
1. Create a free cluster at https://www.mongodb.com/atlas.
2. Under *Database Access*, create a database user and password.
3. Under *Network Access*, add your IP address (or `0.0.0.0/0` for testing only).
4. Click *Connect → Drivers*, copy the connection string, and place it in `MONGODB_URI`, replacing `<username>`, `<password>`, and adding `/todo_api` before the `?`.

### 4. Run the server
```bash
npm start        # or: npm run dev   (auto-restarts on file changes)
```
Expected console output:
```
MongoDB connected
Server running on http://localhost:5001
```
Check it at `http://localhost:5001/health`, which should return `{"status":"ok"}`.

## Testing the Endpoints

Open `api.http` in VS Code with the **REST Client** extension and click *Send Request* above each request. Create a task first, copy the returned `id` into the `@taskId` variable at the top, then run the rest. The same requests can be imported into Postman by copying them in manually or via *Import → Raw text*.

## Endpoint Summary

| Method | Path               | Success       | Error codes                  |
|--------|--------------------|---------------|------------------------------|
| POST   | `/api/tasks`       | 201 Created   | 400 (validation)             |
| GET    | `/api/tasks`       | 200 OK        | 400 (bad `completed` value)  |
| GET    | `/api/tasks/:id`   | 200 OK        | 400 (bad id), 404            |
| PUT    | `/api/tasks/:id`   | 200 OK        | 400, 404                     |
| PATCH  | `/api/tasks/:id`   | 200 OK        | 400, 404                     |
| DELETE | `/api/tasks/:id`   | 204 No Content| 400 (bad id), 404            |

Any unexpected failure (for example a dropped database connection) returns `500 {"error": "Internal Server Error"}` without exposing a stack trace.

### Task object
```json
{
  "title": "Finish REST API assignment",
  "description": "Implement all five endpoints",
  "isCompleted": false,
  "dueDate": "2026-12-20T17:00:00.000Z",
  "createdAt": "2026-12-08T10:00:00.000Z",
  "updatedAt": "2026-12-08T10:00:00.000Z",
  "id": "6756f0c2a1b2c3d4e5f60718"
}
```

## Design Notes
- **PUT vs PATCH:** PUT replaces the task and requires `title`; PATCH updates only the fields sent.
- **Field whitelisting:** only `title`, `description`, `isCompleted`, and `dueDate` are accepted from clients, so `id` and timestamps cannot be overwritten.
- **Validation:** enforced by the Mongoose schema (required, trimmed, 100-character max) and surfaced as 400 responses by the global error handler.
