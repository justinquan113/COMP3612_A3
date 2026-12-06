const path = require('path')
const fs = require('fs')
const express = require('express')

//load each data file once at startup
const loadJson = (file) => {
    const jsonPath = path.join(__dirname, 'data', file)
    return JSON.parse(fs.readFileSync(jsonPath, 'utf8'))
}

const artists = loadJson('artists.json')
const galleries = loadJson('galleries.json')
const paintings = loadJson('paintings-nested.json')

const app = express()

//return all artists
app.get('/api/artists', (req, resp) => {
    resp.json(artists)
})

//return artists with provided country
app.get('/api/artists/:country', (req, resp) => {
    const country = req.params.country.toLowerCase()
    const matches = artists.filter(a => a.Nationality.toLowerCase() == country)
    if (matches.length > 0) {
        resp.json(matches)
    }
    else {
        resp.json({ "message": "no artists for provided country" })
    }
})

//return all galleries
app.get('/api/galleries', (req, resp) => {
    resp.json(galleries)
})

//return galleries in provided country
app.get('/api/galleries/:country', (req, resp) => {
    const country = req.params.country.toLowerCase()
    const matches = galleries.filter(g => g.GalleryCountry.toLowerCase() == country)
    if (matches.length > 0) {
        resp.json(matches)
    }
    else {
        resp.json({ "message": "no galleries for provided country" })
    }
})

//return all paintings
app.get('/api/paintings', (req, resp) => {
    resp.json(paintings)
})

//return the single painting with provided id
app.get('/api/paintings/:id', (req, resp) => {
    const id = req.params.id
    const match = paintings.find(p => p.paintingID == id)
    if (match) {
        resp.json(match)
    }
    else {
        resp.json({ "message": "no painting for provided id" })
    }
})

//Returns JSON for the paintings whose gallery id matches the provided gallery id.
app.get('/api/paintings/gallery/:id', (req, resp) => {
    const id = req.params.id
    const match = paintings.filter(p => p.gallery.galleryID == id)
    if(match.length > 0){
        resp.json(match)
    }
    else{
        resp.json({"message": "no painting in gallery for provided gallery id"})
    }
})

//Returns JSON for the paintings whose artist id matches the provided artist id
app.get('/api/paintings/artist/:id', (req,resp) => {
    const id = req.params.id
    const match = paintings.filter(p => p.artist.artistID == id)
    if(match.length > 0){
        resp.json(match)
    }
    else{
        resp.json({"message": "no painting from artist for provided artist id"})
    }
})

//Returns all paintings whose yearOfWork field is between the two supplied values
app.get('/api/paintings/year/:min/:max', (req,resp) => {
    const min = req.params.min
    const max = req.params.max
    const match = paintings.filter(p => p.yearOfWork >= min && p.yearOfWork <= max)
    if(match.length > 0){
        resp.json(match)
    }
    else{
        resp.json({"message": "no paintings in between " + min + " and " + max})
    }
})

//Returns JSON for the paintings whose title contains (somewhere) the provided text. This search should be case insensitive.
app.get('/api/paintings/title/:text', (req,resp) => {
    const text = req.params.text.toLowerCase()
    const match = paintings.filter(p => p.title.toLowerCase().includes(text))
    if(match.length > 0){
        resp.json(match)
    }
    else{
        resp.json({"message": "no painting with title containing provided text"})
    }
})

//Returns JSON for the paintings that have a color that matches the provided hex value. Each painting has a 
//dominantColors array with the six most common colors in the painting; each of these color values
//comes with a property named name that contains the name for that color. This should be case insensitive.
app.get('/api/paintings/color/:name', (req, resp) => {
    const name = req.params.name.toLowerCase()
    const match = paintings.filter(p => {
        for(let c of p.details.annotation.dominantColors){
            if(c.name.toLowerCase() == name){
                return true
            }
        }
        return false
    })
    if(match.length > 0){
        resp.json(match)
    }
    else{
        resp.json({"message": "no painting with provided color"})
    }
})

//Render supplies the port via an environment variable; 8080 is the local fallback
let port = process.env.PORT || 8080
app.listen(port, () => {
    console.log("Server running at port=" + port)
})