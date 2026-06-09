import con from "../config/db.js";

export const findUserByEmail = async (email) => {
  const { rows } = await con.query("SELECT * FROM users WHERE email = $1", [email]);
  return rows[0];
};

export const createUser = async (name, email, hashedPassword) => {
  const { rows } = await con.query(
    "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email",
    [name, email, hashedPassword]
  );
  return rows[0];
};
