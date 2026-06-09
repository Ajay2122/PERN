import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { findUserByEmail, createUser } from "../models/user.model.js";
import { sendSuccess, sendError } from "../utils/response.js";

const signToken = (user) =>
  jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (await findUserByEmail(email))
      return sendError(res, "Email is already in use", 409);

    const hashed = await bcrypt.hash(password, 10);
    const user = await createUser(name, email, hashed);

    sendSuccess(res, { token: signToken(user), user }, 201);
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await findUserByEmail(email);
    if (!user || !(await bcrypt.compare(password, user.password)))
      return sendError(res, "Invalid email or password", 401);

    sendSuccess(res, {
      token: signToken(user),
      user: { id: user.id, name: user.name, email: user.email },
    });
  } catch (err) {
    next(err);
  }
};
