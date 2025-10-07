const { mongoose } = require('../db'); //importing mongoose from db.js file
const { Schema } = mongoose; //destructuring

const taskSchema = new Schema({
    title: String,
    status: { type: String, enum: ["todo", "in-progress", 'done'], default: "todo" },
    owner: String    
}, { timestamps: true });

const Task = mongoose.model('Task', taskSchema); //creating model

module.exports = mongoose.model('Task', taskSchema);
