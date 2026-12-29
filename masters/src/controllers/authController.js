import User from "../models/User.js"
import passwordService from "../services/passwordService.js"
import tokenService from "../services/tokenService.js"

export default new class AuthController {
    async register(req, res) {
        const {firstname, lastname, email, password} = req.body
        const hashPassword = await passwordService.hashPassword(password)

        const user = await User.create({
            firstname,
            lastname,
            email,
            password: hashPassword
        })

        const token = tokenService.generateToken(user._id)
        res.status(201).json({token})
    }

    async login(req, res) {
        const {email, password} = req.body
        const user = await User.findOne({email}).select("+password")

        if (!user || !await passwordService.comparePassword(password, user.password)) {
            return res.status(400).json({message: "Неверные данные"})
        }

        const token = tokenService.generateToken(user._id)
        res.json({token})
    }

    async getMe(req, res) {
        res.json(req.user)
    }

    async updateUser(req, res) {
        const {firstname, lastname, email, password} = req.body
        const data = {firstname, lastname, email}

        if (password) {
            data.password = await passwordService.hashPassword(password)
        }

        const user = await User.findByIdAndUpdate(req.user._id, data, {returnDocument: "after"})
        res.json(user)
    }
}
