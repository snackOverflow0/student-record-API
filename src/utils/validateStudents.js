export default function validateStudents(name, gradeLevel, section, course){
  if(!name && !gradeLevel && !section && !course) return false
  if(typeof name !== "string" && typeof section !== "string" && typeof course !== "string" ) return false
  if(name.trim().length === 0) return false
  if(gradeLevel.trim().length === 0) return false
  if(section.trim().length === 0) return false
  if(course.trim().length === 0) return false
  return true
}