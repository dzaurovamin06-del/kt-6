import {v4 as uuidv4} from "uuid"
import fs from "fs/promises"

class FileService {
    async saveFile(file) {
        const extensions = {
            "image/jpeg": "jpg",
            "image/png": "png",
            "image/webp": "webp",
            "image/gif": "gif"
        }

        const extension = extensions[file.mimetype]
        if (!extension) {
            throw new Error("Загрузите изображение")
        }

        const fileName = `${uuidv4()}.${extension}`
        const filePath = `uploads/${fileName}`
        await file.mv(filePath)

        return filePath
    }

    async deleteFile(filePath) {
        await fs.rm(filePath, {force: true})
    }
}

export default new FileService()
