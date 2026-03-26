import { students } from "../data/student.data.js"

let currentId = 1

export function findAllStudents() {
  return students
}

export function findStudentById(id) {
  return students.find(s => s.id === id)
}

export function create(name, gradeLevel, section, course) {
  const newStudent = {
    id: currentId++,
    name,
    gradeLevel,
    section,
    course,
    createdAt: new Date()
  }

  students.push(newStudent)
  return newStudent
}

export function update(id, data) {
  const student = findStudentById(id)
  if (!student) return null

  student.name = data.name ?? student.name
  student.gradeLevel = data.gradeLevel ?? student.gradeLevel
  student.section = data.section ?? student.section
  student.course = data.course ?? student.course

  return student
}

export function remove(id) {
  const index = students.findIndex(s => s.id === id)
  if (index === -1) return false

  students.splice(index, 1)
  return true
}