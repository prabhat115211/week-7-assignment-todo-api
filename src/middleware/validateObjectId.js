
// Import the Mongoose library to work with MongoDB
const mongoose = require('mongoose');

// Create middleware to check whether the provided ID has a valid MongoDB ObjectId format
// Reject invalid IDs with a 400 response before sending the request to the database

// Export the validateObjectId middleware so it can be used in other files
module.exports = function validateObjectId(req, res, next) {

  // Check whether the ID received from the URL is a valid MongoDB ObjectId
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {

    // Return a 400 Bad Request response if the ID format is invalid
    return res.status(400).json({
      error: 'Invalid task ID format'
    });
  }

  // Pass the request to the next middleware or route handler if the ID is valid
  next();
};
