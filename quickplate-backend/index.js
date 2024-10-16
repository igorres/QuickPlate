// import express from 'express';
// import bodyParser from 'body-parser';
// import path from 'path';
// import routing from './routing';
// import middleware from './routing/middleware'

const express = require("express")
const bodyParser = require("body-parser")
const path = require("path")
const routing = require("./routing")
const middleware = require('./routing/middleware')


// frontend connection
// TODO:
const app = express();
const serverPort = 3000;//process.env.PORT || 3000;

app.get('/',(req, res) => {
    res.send('Server is ready');
});


app.use(express.static(path.join(__dirname, "../quickplate-fronted/src")))

// second way to sent to front-end
// app.get('/', (req, res) => {
//     res.sendFile(path.join(__dirname, '../quickplate-fronted/src/index.js'))
// })

app.use(bodyParser.urlencoded({ extended: true }))

app.use("/index", middleware, routing)
app.use('/search', routing)


app.listen(serverPort, () => {
    console.log('Server at http://localhost:${serverPort}');
});

