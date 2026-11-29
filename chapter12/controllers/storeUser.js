const bcrypt = require('bcrypt')
const User = require('../models/Users')

const store = async (req, res) => {
    const { username, password } = req.body ?? {}

    if (
        typeof username !== 'string' || !username.trim() ||
        typeof password !== 'string' || !password
    ) {
        return res.status(400).send('Username and password are required')
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10)
        await User.create({
            username: username.trim(),
            password: hashedPassword
        })
        res.redirect('/')
    } catch (error) {
        console.error('Error registering user:', error)
        res.status(500).send('Error registering user')
    }
}

module.exports = { store }
