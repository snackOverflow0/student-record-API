import { Router } from "express"
import {
  getStudents,
  getStudentById,
  addStudent,
  modifyStudent,
  deleteStudent,
} from "../controllers/student.controller.js"

const router = Router()

router.get("/", getStudents)
router.get("/:id", getStudentById)
router.post("/", addStudent)
router.put("/:id", modifyStudent)
router.delete("/:id", deleteStudent)

export default router