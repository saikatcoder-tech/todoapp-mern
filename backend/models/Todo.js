import mongoose from "mongoose";

//create schema( the blueprint or the structure of todo)
const todoSchema = new mongoose.Schema({
    //text, where its required(user must enter) and type is string
    title: {
        type: String,
        required: true
    },
    //it can only be true/false, and its default is false( because user wont write compleetd todods)
    completed: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true //adds created at an dupdated at
});

//creating model suing schema( to access all the model methods to interact with database like Todo.create(), Todo.deleteOne() etc)
const Todo = mongoose.model("TodoTable", todoSchema); //TodoTable - todotables

export default Todo