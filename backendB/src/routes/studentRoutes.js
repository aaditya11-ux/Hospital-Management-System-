import { Router } from "express";
import { getStudents, getStudentsById,createStudent, updateStudent,deleteStudents } from "../controllers/studentControllers.js";
import { authorize } from "../middleware/roleMiddleware.js";
const router = Router();

router.get("/", getStudents);
router.get("/:id", getStudentsById);

router.post("/",createStudent);
router.put("/:id",updateStudent);

router.delete("/:id", authorize("admin"), deleteStudents);


export default router;