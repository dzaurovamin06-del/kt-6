import Category from "../models/Category.js"

export default new class CategoryController {
    async getAllCategories(req, res) {
        const categories = await Category.find()
        res.json(categories)
    }

    async createCategory(req, res) {
        const {name, slug} = req.body
        const category = await Category.create({name, slug})
        res.status(201).json(category)
    }

    async updateCategory(req, res) {
        const {id} = req.params
        const {name, slug} = req.body
        const category = await Category.findByIdAndUpdate(id, {name, slug}, {returnDocument: "after"})
        res.json(category)
    }

    async deleteCategory(req, res) {
        const {id} = req.params
        const category = await Category.findByIdAndDelete(id)
        res.json(category)
    }
}
