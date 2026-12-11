# Database Setup Proof

**Project:** To-Do List REST API (Node.js, Express, MongoDB with Mongoose)
**Database used for testing:** Local MongoDB instance, database name `todo_api`

## 1. Environment Variables

The server reads its configuration from a `.env` file in the project root. A template is provided as `.env.example`. Copy it to `.env` and adjust the values:

```bash
cp .env.example .env
```

The `.env` file used for testing contains three variables:

```
PORT=5001
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/todo_api
```

**PORT** is the port the Express server listens on. It was set to 5001 because port 5000 is reserved by AirPlay Receiver on recent macOS versions. **NODE_ENV** marks the runtime environment. **MONGODB_URI** is the connection string Mongoose uses to reach the database. The file is listed in `.gitignore` so credentials are never committed to the repository.

## 2. Connecting to a Local MongoDB Instance

Install and start MongoDB Community Edition. On macOS with Homebrew:

```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

The default local address is `127.0.0.1:27017`. The `todo_api` database and its `tasks` collection are created automatically the first time a task is saved, so no manual database creation is needed.

## 3. Connecting to a Cloud Database (MongoDB Atlas)

As an alternative to a local instance, create a free cluster at https://www.mongodb.com/atlas. Create a database user under Database Access, and allow your IP address under Network Access. Then choose Connect, then Drivers, copy the connection string, and place it in `.env`, replacing the placeholders and adding the database name before the question mark:

```
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/todo_api?retryWrites=true&w=majority
```

No code changes are required, because the application only reads `MONGODB_URI`.

## 4. Starting the Server and Verifying the Connection

Install dependencies and start the server:

```bash
npm install
npm run dev
```

A successful connection prints the following to the terminal:

```
MongoDB connected
Server running on http://localhost:5001
```

If `MONGODB_URI` is missing or the database is unreachable, the server prints a clear error and exits instead of starting in a broken state.

## 5. Testing the Live Endpoints

With the server running, the endpoints were tested against the live database using Postman at the base URL `http://localhost:5001/api/tasks`.

| Endpoint | Method and URL | Expected result |
|---|---|---|
| Create | `POST /api/tasks` | 201 Created, returns the new task with its `id` |
| Read all | `GET /api/tasks` | 200 OK, returns an array (optional `?completed=true` filter) |
| Read one | `GET /api/tasks/:id` | 200 OK, or 404 if the id does not exist |
| Update | `PUT` or `PATCH /api/tasks/:id` | 200 OK with the updated task, or 404 |
| Delete | `DELETE /api/tasks/:id` | 204 No Content, or 404 |

Tasks created through POST were persisted in MongoDB and returned by GET `/api/tasks` with a 200 OK status, each containing the generated `id`, `title`, `description`, `isCompleted`, `createdAt`, and `updatedAt` fields. Sending a POST without a title returns 400 Bad Request, confirming that validation runs before data reaches the database.

## 6. Troubleshooting

**`MONGODB_URI is not set`:** the `.env` file is missing or empty. Create it as described in section 1.

**`EADDRINUSE` on port 5000:** another process (often AirPlay Receiver on macOS) is using the port. Change `PORT` in `.env` to 5001.

**Connection refused or server selection timeout:** MongoDB is not running locally, or the Atlas IP allow-list does not include your address.
