import { Router } from "express";
import { authorize } from "../middleware/roleMiddleware.js";
import { getPatients, createPatient, updatePatient, deletePatient } from "../controllers/patientController.js";

const router = Router();
router.get("/", authorize("admin", "doctor", "receptionist"), getPatients);
router.post("/", authorize("admin", "receptionist"), createPatient);
router.put("/:id", authorize("admin", "receptionist"), updatePatient);
router.delete("/:id", authorize("admin"), deletePatient);
export default router;
