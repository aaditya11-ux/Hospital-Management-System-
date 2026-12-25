import { Router } from "express";
import { authorize } from "../middleware/roleMiddleware.js";
import { getMine, createMine, updateMine, deleteMine } from "../controllers/myAppointmentController.js";

const router = Router();
router.use(authorize("patient"));
router.get("/", getMine);
router.post("/", createMine);
router.put("/:id", updateMine);
router.delete("/:id", deleteMine);
export default router;
