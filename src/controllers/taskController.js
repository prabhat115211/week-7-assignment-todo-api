
// Import the Task model to interact with the MongoDB tasks collection
const Task = require('../models/Task');

// Define the fields that clients are allowed to create or update
const ALLOWED_FIELDS = ['title', 'description', 'isCompleted', 'dueDate'];

// Create a function to select only the allowed fields from the request body
function pickAllowed(body) {

  // Create an empty object to store the approved data
  const data = {};

  // Loop through each field in the allowed fields list
  for (const key of ALLOWED_FIELDS) {

    // Check whether the current field has a value in the request body
    if (body[key] !== undefined) data[key] = body[key];
  }

  // Return the object containing only allowed fields
  return data;
}

// POST /api/tasks - Create a new task
exports.createTask = async (req, res, next) => {
  try {

    // Create a new task using the allowed data received from the client
    const task = await Task.create(pickAllowed(req.body || {}));

    // Send a success response with status code 201 and the created task
    res.status(201).json(task);

  } catch (err) {

    // Pass any error to the global error-handling middleware
    next(err); // ValidationError is handled as a 400 Bad Request
  }
};

// GET /api/tasks?completed=true|false - Retrieve all tasks
exports.getTasks = async (req, res, next) => {
  try {

    // Create an empty filter object for searching tasks
    const filter = {};

    // Check whether the completed query parameter was provided
    if (req.query.completed !== undefined) {

      // Check whether the query value is either true or false
      if (!['true', 'false'].includes(req.query.completed)) {

        // Return a 400 error if the query value is invalid
        return res.status(400).json({
          error: 'Query parameter "completed" must be "true" or "false"'
        });
      }

      // Convert the query string into a Boolean value for filtering
      filter.isCompleted = req.query.completed === 'true';
    }

    // Find tasks matching the filter and sort them by newest first
    const tasks = await Task.find(filter).sort({ createdAt: -1 });

    // Send the retrieved tasks with status code 200
    res.status(200).json(tasks);

  } catch (err) {

    // Pass any error to the global error-handling middleware
    next(err);
  }
};

// GET /api/tasks/:id - Retrieve a single task by its ID
exports.getTaskById = async (req, res, next) => {
  try {

    // Find a task in MongoDB using the ID from the URL
    const task = await Task.findById(req.params.id);

    // Check whether the requested task exists
    if (!task) return res.status(404).json({ error: 'Task not found' });

    // Return the requested task with status code 200
    res.status(200).json(task);

  } catch (err) {

    // Pass any error to the global error-handling middleware
    next(err);
  }
};

// Create a shared function for handling PUT and PATCH requests
// PUT replaces the task, while PATCH updates only selected fields
async function applyUpdate(req, res, next, { full }) {
  try {

    // Find the task using the ID provided in the URL
    const task = await Task.findById(req.params.id);

    // Return a 404 error if the task does not exist
    if (!task) return res.status(404).json({ error: 'Task not found' });

    // Select only the allowed fields from the request body
    const updates = pickAllowed(req.body || {});

    // Check whether the request is a full replacement using PUT
    if (full) {

      // Reset omitted optional fields to their default values
      task.title = updates.title;

      // Set description to an empty string if it was not provided
      task.description = updates.description !== undefined ? updates.description : '';

      // Set isCompleted to false if it was not provided
      task.isCompleted = updates.isCompleted !== undefined ? updates.isCompleted : false;

      // Remove the due date if it was not provided
      task.dueDate = updates.dueDate !== undefined ? updates.dueDate : undefined;

    } else {

      // Check whether the request contains any valid fields to update
      if (Object.keys(updates).length === 0) {

        // Return a 400 error if no valid update fields were provided
        return res.status(400).json({ error: 'No valid fields provided to update' });
      }

      // Update only the fields provided in the request
      task.set(updates);
    }

    // Save the updated task to MongoDB and run schema validation
    await task.save(); // Checks required fields, trimming, maximum length, and data types

    // Return the updated task with status code 200
    res.status(200).json(task);

  } catch (err) {

    // Pass any error to the global error-handling middleware
    next(err);
  }
}

// PUT /api/tasks/:id - Replace an existing task completely
exports.replaceTask = (req, res, next) =>

    // Call the shared update function with full set to true
    applyUpdate(req, res, next, { full: true });

// PATCH /api/tasks/:id - Update selected fields of an existing task
exports.updateTask = (req, res, next) =>

    // Call the shared update function with full set to false
    applyUpdate(req, res, next, { full: false });

// DELETE /api/tasks/:id - Delete a task by its ID
exports.deleteTask = async (req, res, next) => {
  try {

    // Find the task by ID and delete it from MongoDB
    const task = await Task.findByIdAndDelete(req.params.id);

    // Return a 404 error if the task does not exist
    if (!task) return res.status(404).json({ error: 'Task not found' });

    // Send status code 204 to indicate successful deletion with no response body
    res.status(204).send();

  } catch (err) {

    // Pass any error to the global error-handling middleware
    next(err);
  }
};
