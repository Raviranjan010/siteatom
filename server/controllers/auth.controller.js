import User from "../models/user.model.js"
import jwt from 'jsonwebtoken'

export const googleAuth = async (req, res) => {
    try {
        const { name, email, avatar } = req.body
        if (!email) {
            return res.status(400).json({
                message: "email is required"
            })
        }

        let user = await User.findOne({ email })
        if (!user) {
            user = await User.create({ name, email, avatar })
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "10d" })
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 1000 * 60 * 60 * 24 * 10
        })

        return res.status(200).json(user)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: `google auth failed ${error}` })
    }
}


// Making logout function

export const logOut = async (req, res) => {
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            path: '/',
        })
        return res.status(200).json({ message: 'logout successful' })
    }
    catch (error) {
        return res.status(500).json({ message: `logout failed ${error}` })
    }
}
