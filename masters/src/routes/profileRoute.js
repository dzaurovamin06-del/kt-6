import {Router} from "express"
import authController from "../controllers/authController.js"
import auth from "../middleware/auth.js"

const router = Router()

router.get("/", auth.authUser, authController.getMe)
router.patch("/", auth.authUser, authController.updateUser)

export default router
