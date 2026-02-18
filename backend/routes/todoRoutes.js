import express from "express";
import { createTodo, deleteTodos, getAllTodos, toggleTodos, updateTodos } from "../controllers/todoControllers.js";

const router = express.Router();

//routes
router.post("/create", createTodo); //http://localhost:8000/api/todos/create
router.get("/getall", getAllTodos); //http://localhost:8000/api/todos/getall
router.put("/update/:id", updateTodos); //http://localhost:8000/api/todos/update/id
router.delete("/delete/:id", deleteTodos); //http://localhost:8000/api/todos/delete/id
router.put("/toggle/:id", toggleTodos); //http://localhost:8000/api/todos/toggle/id

export default router