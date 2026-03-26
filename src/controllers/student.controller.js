import {
  findAllStudents,
  findStudentById,
  create,
  update,
  remove
} from "../services/student.service.js"

import validateStudents from "../utils/validateStudents.js"

export function getStudents(req, res){
  res.json(findAllStudents())
}

export function getStudentById(req, res){
  const { id } = req.params

  const student = findStudentById(Number(id))
  if(!student){
    res.status(404).json({ error: "Student not found" })
  }

  res.json(student)
}

export function addStudent(req, res){
  const { name, gradeLevel, section, course } = req.body

  if(!validateStudents){
    res.status(404).json({ error: "Invalid Student" })
  }

  const newStudent = create(name, gradeLevel, section, course)
  res.status(201).json(newStudent)
}

export function modifyStudent(req, res){
  const { id } = req.params
  const { name, gradeLevel, section, course } = req.body

  const updated = update(Number(id), {name, gradeLevel, section, course})
  if(!updated){
    res.status(404).json({ error: "Student not found" })
  }

  res.json(updated)
}

export function deleteStudent(req, res){
  const { id } = req.params

  const deleted = remove(Number(id))
  if(!deleted){
    res.status(404).json({ error: "Student not found" })
  }

  res.json({ message: "Student deleted" })
}
