import Master from "../models/Master.js"
import fileService from "../services/fileService.js"

export default new class MasterController {
    async getMasters(req, res) {
        const {categoryId, city, price} = req.query
        const filter = {}

        if (categoryId) {
            filter.categoryId = categoryId
        }

        if (city) {
            filter.city = city
        }

        if (price) {
            filter.priceFrom = {$lte: Number(price)}
        }

        const masters = await Master.find(filter)
        res.json(masters)
    }

    async getMaster(req, res) {
        const {id} = req.params
        const master = await Master.findById(id)

        if (!master) {
            return res.status(404).json({message: "Мастер не найден"})
        }

        res.json(master)
    }

    async createMaster(req, res) {
        const {name, city, priceFrom, description, categoryId} = req.body || {}

        const images = []

        const uploadedImages = req.files?.images || req.files?.["images[]"]
        if (uploadedImages) {
            const files = Array.isArray(uploadedImages) ? uploadedImages : [uploadedImages]

            for (const file of files) {
                images.push(await fileService.saveFile(file))
            }
        }

        const master = await Master.create({
            name,
            city,
            priceFrom,
            description,
            images,
            categoryId,
            userId: req.user._id
        })

        res.status(201).json(master)
    }

    async updateMaster(req, res) {
        const {id} = req.params
        const {name, city, priceFrom, description, categoryId, rating} = req.body || {}
        const master = await Master.findById(id)

        if (!master) {
            return res.status(404).json({message: "Мастер не найден"})
        }

        if (master.userId.toString() !== req.user._id.toString() && req.user.role !== "admin") {
            return res.status(403).json({message: "Нет доступа"})
        }

        const data = {
            name,
            city,
            priceFrom,
            description,
            categoryId
        }

        if (req.user.role === "admin") {
            data.rating = rating
        }

        const uploadedImages = req.files?.images || req.files?.["images[]"]
        if (uploadedImages) {
            const files = Array.isArray(uploadedImages) ? uploadedImages : [uploadedImages]
            const images = []

            for (const file of files) {
                images.push(await fileService.saveFile(file))
            }

            data.images = images
        }

        const updatedMaster = await Master.findByIdAndUpdate(id, data, {returnDocument: "after", runValidators: true})
        if (uploadedImages) {
            for (const image of master.images) {
                await fileService.deleteFile(image)
            }
        }

        res.json(updatedMaster)
    }

    async deleteMaster(req, res) {
        const {id} = req.params
        const master = await Master.findById(id)

        if (!master) {
            return res.status(404).json({message: "Мастер не найден"})
        }

        if (master.userId.toString() !== req.user._id.toString() && req.user.role !== "admin") {
            return res.status(403).json({message: "Нет доступа"})
        }

        for (const image of master.images) {
            await fileService.deleteFile(image)
        }

        await Master.findByIdAndDelete(id)
        res.json(master)
    }
}
