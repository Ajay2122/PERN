import { Router } from "express";
import { getAll, create, update, remove } from "../controllers/todo.controller.js";
import authMiddleware from "../middleware/auth.js";
import validate from "../middleware/validate.js";
import { createTodoSchema, updateTodoSchema } from "../validators/todo.validator.js";

const router = Router();

router.use(authMiddleware);

router.get("/",     getAll);
router.post("/",    validate(createTodoSchema), create);
router.put("/:id",  validate(updateTodoSchema), update);
router.delete("/:id", remove);

export default router;
