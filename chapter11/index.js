const express = require('express')
const path = require('path')
const app = express()
const ejs = require('ejs')
const mongoose = require('mongoose')
const fileUpload = require('express-fileupload')
const getPostController = require('./controllers/getPost')
const homeController = require('./controllers/home')
const newPostController = require('./controllers/newPostController')
const newUserController = require('./controllers/newUsers')
const loginController = require('./controllers/login')
const loginUserController = require('./controllers/loginUser')
const logoutController = require('./controllers/logout')
const storePostController = require('./controllers/storePost')
const storeUserController = require('./controllers/storeUser')
const authMiddleware = require('./middleware/authMiddleware')
const redirectIfAuthenticatedMiddleware = require('./middleware/redirectIfAuthenticatedMiddleware')
const validateMiddleware = require('./middleware/validateMiddleware')
const expressSession = require('express-session');

app.use(expressSession({
    name:'learnnodejs.sid',
    secret: 'my-secret-key',
    resave: false,
    saveUninitialized: false
}));

app.use((req, res, next) => {
    res.locals.isAuthenticated = Boolean(req.session?.userId)
    next()
})

app.use(fileUpload());

/* Set EJS as the templating engine */
app.set('view engine','ejs')

/* Serving static files */
app.use(express.static(path.join(__dirname, 'public')))

/* Parse form bodies (application/x-www-form-urlencoded) */
app.use(express.json())     

/* Parse form bodies (application/x-www-form-urlencoded) */
app.use(express.urlencoded({ extended: true }))

/* Page Routing for the App = Controller*/

app.use((req, res, next) => {
  console.log(new Date().toISOString(), req.method, req.originalUrl);
  next();
});

app.get('/', homeController.index)
app.get('/post/:id', getPostController.show)
app.get('/posts/new', authMiddleware, newPostController.show)
app.post('/posts/store', authMiddleware, validateMiddleware, storePostController.store)
app.get('/auth/register', redirectIfAuthenticatedMiddleware, newUserController.show)
app.get('/auth/login', redirectIfAuthenticatedMiddleware, loginController.show)
app.post('/users/register', redirectIfAuthenticatedMiddleware, storeUserController.store)
app.post('/users/login', redirectIfAuthenticatedMiddleware, loginUserController.login)
app.post('/users/logout', logoutController.logout)

app.use((req, res) => {
    res.status(404).render('notfound')
})

/* Connect to MongoDB and start server after routes are defined */
/* Server nur starten wenn DB-Connection hergestellt werden kann, Betriebssicherheit */
mongoose.connect('mongodb://127.0.0.1:27017/my_database').then(() => {
    console.log('Connected to MongoDB');

    app.listen(4000, () => {
        console.log('App listening on port 4000')
    })
}).catch(err => {
    console.error('MongoDB connection error:', err);
})