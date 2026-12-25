import express from "express";
import studentsRoutes from "./src/routes/studentRoutes.js"
import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { ensureDatabase, testConnection } from "./src/config/db.js";
import { initDb } from "./src/config/initDb.js";
import cookieParser from "cookie-parser";
import { uploadAvatar } from "./src/middleware/uploadMiddleware.js";
import appointmentRoutes from "./src/routes/appointmentRoutes.js";
import patientRoutes from "./src/routes/patientRoutes.js";
import myAppointmentRoutes from "./src/routes/myAppointmentRoutes.js";
import authRoutes from "./src/routes/authRoutes.js"
import { protect } from "./src/middleware/authMiddleware.js";

const app = express();
const PORT = 8000;

app.use(express.json());
app.use(cookieParser());
app.use(logger);

app.get("/", (req, res) => {
  res.send("Backend says hello to you!");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Server is healthy",
  });
});

app.get("/api/about", (req, res) => {
  res.json({
    project: "class",
    version: "v1.2.1",
  });
});

app.use("/api/students",protect, studentsRoutes);
app.post("/api/auth/register", uploadAvatar);
app.use("/uploads", express.static("uploads"));
app.use("/api/patients", protect, patientRoutes);
app.use("/api/appointments", protect, appointmentRoutes);
app.use("/api/my-appointments", protect, myAppointmentRoutes);
app.use("/api/auth", authRoutes);

app.use(notFound);
app.use(errorHandler);

// app.listen(PORT, () => {
//   console.log(`Server is runnin on ${PORT}`);
// });
async function start() {
  try{
    await initDb();
    app.listen(PORT, (err)=>{
    if (err) { console.error('Could not listen on port ' + PORT + ': ' + err.code + ' ' + err.message); process.exit(1); }
      console.log(`Server started at ${PORT}`)
    });
  } catch(error){
    console.error("Could not start the server:");
    console.error(error);
    process.exit(1);
}
}
start()




