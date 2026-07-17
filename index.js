const express = require('express')
const path = require('path')

const app = express()
const port = 8080

app.use(express.static(path.join(__dirname, 'pages')))

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'pages', 'index.html'))
})

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'pages', 'about.html'))
})
app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'pages', 'contact.html'))
})
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'pages', '404.html'))
})

app.listen(port, () => {
    console.log(`Server running in http://localhost:${port}`)
})