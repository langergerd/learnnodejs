const bcrypt = require('bcrypt')
const User = require('../models/Users')

const login = async (req, res) => {
    const { username, password } = req.body ?? {}

    if (
        typeof username !== 'string' || !username.trim() ||
        typeof password !== 'string' || !password
    ) {
        return res.status(400).render('login', {
            error: 'Username and password are required'
        })
    }

    try {
        const user = await User.findOne({ username: username.trim() })
        const passwordMatches = user && await bcrypt.compare(password, user.password)

        if (!passwordMatches) {
            return res.status(401).render('login', {
                error: 'Invalid username or password'
            })
        }
/* ToDo: Implement session management or token generation here for logged-in users */
        req.session.userId = user._id

        return res.redirect('/')
        
    } catch (error) {
        console.error('Error logging in user:', error)
        return res.status(500).send('Error logging in user')
    }
}

module.exports = { login }
