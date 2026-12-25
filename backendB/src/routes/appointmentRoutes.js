import { Router } from "express";
import { authorize } from "../middleware/roleMiddleware.js";
import {
  getAppointments, getOptions, createAppointment, updateAppointment, deleteAppointment,
} from "../controllers/appointmentController.js";

const router = Router();
router.get("/options", authorize("admin", "receptionist"), getOptions);
router.get("/", authorize("admin", "receptionist", "doctor"), getAppointments);
router.post("/", authorize("admin", "receptionist"), createAppointment);
router.put("/:id", authorize("admin", "receptionist", "doctor"), updateAppointment);
router.delete("/:id", authorize("admin"), deleteAppointment);
export default router;
