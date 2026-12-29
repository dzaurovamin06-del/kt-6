import mongoose from "mongoose"

export default async function connect() {
    await mongoose.connect("mongodb://127.0.0.1:27017/masters")
    console.log("Успешное подключение к БД")
}
