import * as Todo from "../models/todo.model.js";
import { sendSuccess, sendError } from "../utils/response.js";

export const getAll = async (req, res, next) => {
  try {
    const todos = await Todo.getAllTodos(req.user.id);
    sendSuccess(res, todos);
  } catch (err) {
    next(err);
  }
};

export const create = async (req, res, next) => {
  try {
    const { title, description = "" } = req.body;
    const todo = await Todo.createTodo(req.user.id, title, description);
    sendSuccess(res, todo, 201);
  } catch (err) {
    next(err);
  }
};

export const update = async (req, res, next) => {
  try {
    const { title, description = "", completed = false } = req.body;
    const todo = await Todo.updateTodo(
      req.params.id,
      req.user.id,
      title,
      description,
      completed
    );
    if (!todo) return sendError(res, "Todo not found", 404);
    sendSuccess(res, todo);
  } catch (err) {
    next(err);
  }
};

export const remove = async (req, res, next) => {
  try {
    const todo = await Todo.deleteTodo(req.params.id, req.user.id);
    if (!todo) return sendError(res, "Todo not found", 404);
    sendSuccess(res, { message: "Deleted successfully", todo });
  } catch (err) {
    next(err);
  }
};
