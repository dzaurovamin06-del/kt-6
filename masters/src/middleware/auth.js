import User from "../models/User.js"
import tokenService from "../services/tokenService.js"

class Auth {
    async authUser(req, res, next) {
        try {
            const token = tokenService.extractToken(req)
            const payload = tokenService.verifyToken(token)
            const user = await User.findById(payload._id)

            if (!user) {
                return res.status(401).json({message: "Пользователь не найден"})
            }

            req.user = user
            next()
        } catch {
            res.status(401).json({message: "Нет доступа"})
        }
    }
}

export default new Auth()
