const express = require('express')
const app = express ()
const PORT = 3000
const postsRouter = require('./routers/posts')

app.use("/api/posts", postsRouter)
app.use(express.static('public'))

app.listen(PORT, () => {
    console.log(`Blog API is running on http://localhost${PORT}`)
})

app.get('/', (req, res) => {
    res.send ('Welcome to blog server API')
})

