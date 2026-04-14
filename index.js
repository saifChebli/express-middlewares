import express from 'express'


const app = express()


const port = process.env.PORT

// EJS : Template Engine => We can render HTML dynamically using EJS + EXPRESS

app.set('view engine' , 'ejs') // SET Ejs


// Basic Example of a Middleware
// req -> incoming request
// res -> response
// next() -> passes control to the next step // Without next() -> request stops

// app.use((req , res , next) => {
//     console.log('Step 1')
//     next()
// })

// app.use((req , res , next) => {
//     console.log('Step 2')
//     next()
// })

// Types of Middleware

// -------------------- Application Level Middleware ----------------------- //
// Applies to all routes
// app.use((req , res , next) => {
//     console.log('Runs for every request')
//     next()
// })

// -------------------- Route Level Middleware ---------------------------- //

// const adminMiddleware = (req,res,next) => {
//     console.log('Admin Middleware')
//     next()
// }


// app.get('/admin' , adminMiddleware , (req , res) => {
//     res.send('Admin page')
// })

// -------------------- Built in Middleware ------------------------------- //

// app.use(express.json()) // parses JSON body


// --------------------- Third Party Middleware -------------------------- //

// Installed from npm : helmet , morgan , cors

// app.get('/' , (req , res) => {
//     res.send('Final Response')
// })

// app.get('/users' , (req , res) => {
//     res.send('List of users')
// })

// ROUTES

// app.get('/' , (req , res) => {
//     res.render('home')
// })

// Real Use case : Authentication


const authMiddleware = (req , res , next) => {
    const isLoggedIn = true

    if(!isLoggedIn){
        return res.status(401).send('Unauthorized')
    }

    next()
}

app.get('/dashboard' , authMiddleware , (req , res) => {
    res.send('Welcome to dashboard')
})


// Real Use case : Logging

app.use((req,res,next) => {
    console.log(`${req.method} ${req.url}`)
    next()
})

app.get('/products' , (req , res) => {
    res.send('Products List')
})

app.get('/' , (req , res) => {
    res.json({message : "Welcome to our API !"})
})


app.listen(port , () => {
    console.log(`Server running on port ${port}`)
})