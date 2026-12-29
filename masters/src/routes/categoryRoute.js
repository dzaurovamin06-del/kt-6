import {Router} from "express"
import categoryController from "../controllers/categoryController.js"
import auth from "../middleware/auth.js"
import admin from "../middleware/admin.js"

const router = Router()

router.get("/", categoryController.getAllCategories)
router.post("/", auth.authUser, admin.checkAdmin, categoryController.createCategory)
router.patch("/:id", auth.authUser, admin.checkAdmin, categoryController.updateCategory)
router.delete("/:id", auth.authUser, admin.checkAdmin, categoryController.deleteCategory)

export default router
