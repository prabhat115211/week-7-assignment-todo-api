
// Import the Express library to create the backend application and handle HTTP requests
const express = require('express');

// Import the task routes that handle all task-related API requests
const taskRoutes = require('./routes/taskRoutes');

// Import the middleware functions for handling unknown routes and application errors
const { notFound, errorHandler } = require('./middleware/errorHandler');

// Create an Express application
const app = express();

// Register JSON middleware to parse incoming JSON request bodies
// Set the maximum request body size to 100 kilobytes for security
app.use(express.json({ limit: '100kb' }));

// Create the root route to check whether the To-Do API is running
// Return a success message and the task API endpoint with status code 200
app.get('/', (req, res) =>
    res.status(200).json({
        message: 'To-Do API is running',
        tasks: '/api/tasks'
    })
);

// Create a health-check route to verify that the server is working
// Return an OK status with HTTP status code 200
app.get('/health', (req, res) =>
    res.status(200).json({
        status: 'ok'
    })
);

// Register the task routes under the /api/tasks URL
// All task-related requests will be handled by the taskRoutes router
app.use('/api/tasks', taskRoutes);

// Register the 404 middleware to handle requests to routes that do not exist
app.use(notFound);

// Register the global error-handling middleware
// This must be registered last to handle errors from previous middleware and routes
app.use(errorHandler);

// Export the Express application so it can be used by the server file
module.exports = app;
