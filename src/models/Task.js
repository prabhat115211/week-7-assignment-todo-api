
// Import the Mongoose library to create and manage MongoDB schemas and models
const mongoose = require('mongoose');

// Create a schema to define the structure and validation rules of a task
const taskSchema = new mongoose.Schema(

    // Define all the fields that each task will contain
    {
        // Define the title field of the task
        title: {

            // Set the title field data type to String
            type: String,

            // Make the title field mandatory and display an error if it is missing
            required: [true, 'Title is required'],

            // Remove unnecessary spaces from the beginning and end of the title
            trim: true,

            // Set the maximum allowed title length to 100 characters
            maxlength: [100, 'Title cannot exceed 100 characters'],
        },

        // Define the description field as a String
        // Remove extra spaces and use an empty string as the default value
        description: { type: String, trim: true, default: '' },

        // Define the task completion status as a Boolean
        // Set the default completion status to false
        isCompleted: { type: Boolean, default: false },

        // Define the dueDate field as a Date to store the task deadline
        dueDate: { type: Date },
    },

    // Define additional settings for the task schema
    {
        // Automatically create createdAt and updatedAt timestamps
        timestamps: true,

        // Customize how task documents are converted into JSON responses
        toJSON: {

            // Transform the document before sending it as JSON
            transform(doc, ret) {

                // Convert MongoDB's _id into a String and expose it as id
                ret.id = ret._id.toString();

                // Remove the original MongoDB _id field from the JSON response
                delete ret._id;

                // Remove the internal Mongoose version field from the JSON response
                delete ret.__v;

                // Return the modified JSON document
                return ret;
            },
        },
    }
);

// Create and export the Task model using the taskSchema
// Other files can import this model to create, find, update, and delete tasks
module.exports = mongoose.model('Task', taskSchema);
