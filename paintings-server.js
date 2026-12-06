const path = require('path')
const fs = require('fs')
const express = require('express')

const file = "paintings-nested.json"

const jsonPath = path.join(__dirname, 'data', file)
const jsonData = fs.readFileSync(jsonPath, 'utf8')

const paintings = JSON.parse(jsonData)

const app = express()

//return all paintings
app.get('/api/paintings', (req, resp) => {
    resp.json(paintings)
})

let port = 8081
app.listen(port, () => {
    console.log("Server running at port=" + port)
})