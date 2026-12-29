import express from "express"
import cors from "cors"
import fileUpload from "express-fileupload"
import connect from "./src/config/db.js"
import authRouter from "./src/routes/authRoute.js"
import profileRouter from "./src/routes/profileRoute.js"
import categoryRouter from "./src/routes/categoryRoute.js"
import masterRouter from "./src/routes/masterRoute.js"
import "dotenv/config"

const app = express()

app.use(express.json())
app.use(cors())
app.use(fileUpload())
app.use("/uploads", express.static("uploads"))

app.use("/api/auth", authRouter)
app.use("/api/profile", profileRouter)
app.use("/api/categories", categoryRouter)
app.use("/api/masters", masterRouter)

const PORT = process.env.PORT || 7000

await connect()

app.listen(PORT, () => {
    console.log("Сервер успешно запущен:", `http://localhost:${PORT}`)
})
