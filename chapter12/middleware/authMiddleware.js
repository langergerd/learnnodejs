const User = require('../models/Users')

const authMiddleware = async (req, res, next) => {
    if (!req.session?.userId) {
        return res.redirect('/auth/login')
    }

    try {
        const user = await User.findById(req.session.userId)

        if (!user) {
            return res.redirect('/auth/login')
        }

        return next()
    } catch (error) {
        return next(error)
    }
}

module.exports = authMiddleware
