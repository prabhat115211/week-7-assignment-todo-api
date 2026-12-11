
// Load environment variables from the .env file into process.env
require('dotenv').config();

// Import the Express application from the src/app.js file
const app = require('./src/app');

// Import the database connection function from the configuration file
const connectDB = require('./src/config/db');

// Get the server port from the environment variables
// Use port 5000 as the default if no PORT is specified
const PORT = process.env.PORT || 5000;

// Create an asynchronous function to start the server
(async () => {
  try {

    // Connect to the MongoDB database before starting the server
    await connectDB();

    // Start the Express server and listen for incoming requests
    // Display a message when the server starts successfully
    app.listen(PORT, () =>
        console.log(`Server running on http://localhost:${PORT}`)
    );

  } catch (err) {

    // Display an error message if the server fails to start
    console.error('Failed to start server:', err.message);

    // Stop the application with exit code 1 to indicate an error
    process.exit(1);
  }
})();
