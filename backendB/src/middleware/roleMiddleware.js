import { findById } from "../models/userModel.js";
import { AppError } from "../utils/AppError.js";

// Use after protect: authorize("admin", "doctor")
export const authorize = (...roles) => async (req, res, next) => {
  const user = await findById(req.userId);
  if (!user || !roles.includes(user.role)) {
    throw new AppError("You do not have permission to do this", 403);
  }
  next();
};
