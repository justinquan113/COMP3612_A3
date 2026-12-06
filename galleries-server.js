const path = require('path')
const fs = require('fs')
const express = require('express')

const file = "artists.json"

const jsonPath = path.join(__dirname, 'data', file)
const jsonData = fs.readFileSync(jsonPath, 'utf8')

const artists = JSON.parse(jsonData)

const app = express()

//return all artists
app.get('/api/artists', (req, resp) => {
    resp.json(artists)
})