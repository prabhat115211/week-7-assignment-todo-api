
// Import the Express library to create and manage API routes
const express = require('express');

// Import the task controller containing functions for task operations
const ctrl = require('../controllers/taskController');

// Import middleware to validate MongoDB ObjectIds from request URLs
const validateObjectId = require('../middleware/validateObjectId');

// Create an Express Router to organize task-related API routes
const router = express.Router();

// Define the root route (/)
// POST creates a new task using the createTask controller
// GET retrieves all tasks using the getTasks controller
router.route('/')
    .post(ctrl.createTask)
    .get(ctrl.getTasks);

// Define a route that accepts a task ID as a URL parameter
router

    // Apply the route pattern /:id to handle requests for a specific task
    .route('/:id')

    // Validate the task ID before processing any request to this route
    .all(validateObjectId)

    // GET retrieves a specific task by its ID
    .get(ctrl.getTaskById)

    // PUT replaces the entire task with new data
    .put(ctrl.replaceTask)

    // PATCH updates selected fields of an existing task
    .patch(ctrl.updateTask)

    // DELETE removes the specified task from the database
    .delete(ctrl.deleteTask);

// Export the router so it can be connected to the main Express application
module.exports = router;
