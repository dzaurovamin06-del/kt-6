import {Router} from "express"
import masterController from "../controllers/masterController.js"
import auth from "../middleware/auth.js"

const router = Router()

router.get("/", masterController.getMasters)
router.get("/:id", masterController.getMaster)
router.post("/", auth.authUser, masterController.createMaster)
router.patch("/:id", auth.authUser, masterController.updateMaster)
router.delete("/:id", auth.authUser, masterController.deleteMaster)

export default router
