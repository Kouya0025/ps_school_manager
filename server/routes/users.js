import express from "express";
import { registerStudent, registerTeacher, registerAdmin, updateStudent, updateTeacher, updateAdmin, deleteStudent, deleteTeacher, deleteAdmin, getStudents, getAdmins, getTeachers, getStudent, getTeacher, getAdmin, getClassStudents } from "../controllers/users.js";

const router = express.Router()

router.post("/register/student", registerStudent)
router.post("/register/teacher", registerTeacher)
router.post("/register/admin", registerAdmin)

router.put("/update/student", updateStudent)
router.put("/update/teacher", updateTeacher)
router.put("/update/admin", updateAdmin)

router.delete("/delete/student/:id", deleteStudent);
router.delete("/delete/teacher/:id", deleteTeacher);
router.delete("/delete/admin/:id", deleteAdmin);

router.get("/students", getStudents)
router.get("/teachers", getTeachers)
router.get("/admins", getAdmins)
router.get("/student/:id", getStudent)
router.get("/teacher/:id", getTeacher)
router.get("/admin/:id", getAdmin)
router.get("/class/:id/students", getClassStudents)

export default router