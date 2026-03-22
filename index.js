require('dotenv').config()
const express = require('express')
// or import express from "express"

const app = express()
// like we have Math we get a lot of methods , similarly we get app

const port = 3000
// can listen at any one of the ports available

app.get('/', (req, res) => {
  res.send('Hello World!')
})
// listen at '/' if any req comes respond hello world

app.get('/twitter', (req,res) => {
    res.send('shubhsharma_twitter')
    // various types of response (res.send , res.file ,,,)
})

app.get('/login', (req,res) => {
    res.send('<h1>please login at chai and code </h1>')
})

app.get('/youtube', (req,res) => {
    res.send('<h2> chai aur code </h2>')
})
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})

// we have build a server which is listening on /, /twitter ,..

// can run like ctrl+alt+n on terminal 
// or run from script npm run start (mentioned in package.json)