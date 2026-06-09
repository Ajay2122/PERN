import con from "../config/db.js";

export const getAllTodos = async (userId) => {
  const { rows } = await con.query(
    "SELECT * FROM todos WHERE user_id = $1 ORDER BY created_at DESC",
    [userId]
  );
  return rows;
};

export const createTodo = async (userId, title, description) => {
  const { rows } = await con.query(
    "INSERT INTO todos (user_id, title, description) VALUES ($1, $2, $3) RETURNING *",
    [userId, title, description]
  );
  return rows[0];
};

export const updateTodo = async (id, userId, title, description, completed) => {
  const { rows } = await con.query(
    `UPDATE todos
     SET title = $1, description = $2, completed = $3
     WHERE id = $4 AND user_id = $5
     RETURNING *`,
    [title, description, completed, id, userId]
  );
  return rows[0];
};

export const deleteTodo = async (id, userId) => {
  const { rows } = await con.query(
    "DELETE FROM todos WHERE id = $1 AND user_id = $2 RETURNING *",
    [id, userId]
  );
  return rows[0];
};
