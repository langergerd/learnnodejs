const logout = (req, res, next) => {
    req.session.destroy(error => {
        if (error) {
            return next(error)
        }

        res.clearCookie('learnnodejs.sid')
        return res.redirect('/')
    })
}

module.exports = { logout }
