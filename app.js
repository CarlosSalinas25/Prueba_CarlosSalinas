import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import studentsRoutes from "./src/routes/students.js";
import specialityRoutes from "./src/routes/speciality.js";
import teachersRoutes from "./src/routes/teachers.js";
import tuitionsRoutes from "./src/routes/tuition_pay.js";
import assigmentsRoutes from "./src/routes/assigments.js";
import loginRoutes from "./src/routes/loginStudents.js";


const app = express();

app.use(cors({
    origin:["http://localhost:5173", "http://localhost:5174", "http://localhost:5175"]
    
}));

app.use(cookieParser());

app.use(express.json());

app.use("/api/students", studentsRoutes);
app.use("/api/speciality", specialityRoutes);
app.use("/api/teachers", teachersRoutes);
app.use("/api/tuitions", tuitionsRoutes);
app.use("/api/assigments", assigmentsRoutes);
app.use("/api/login", loginRoutes);


export default app;