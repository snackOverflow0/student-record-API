import express from "express"
import studentRoutes from "./routes/student.routes.js"

const PORT = 3000
const app = express()

app.use(express.json())

app.use("/student", studentRoutes)

app.get("/", (req, res) => {
  res.json({ message: "Student Records API is running!!!" })
})

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`)
})