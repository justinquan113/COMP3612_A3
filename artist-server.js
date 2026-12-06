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

//return artists with provided country
app.get('/api/artists/:country', (req, resp) => {
    const country = req.params.country.toLowerCase()
    const matches = artists.filter(a => a.Nationality.toLowerCase() == country)
    if(matches.length > 0){
        resp.json(matches)
    }
    else{
        resp.json({"message": "no artists for provided country"})
    }
})

let port = 8080
app.listen(port, () => {
    console.log("Server running at port=" + port)
})