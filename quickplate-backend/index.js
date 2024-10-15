//import express from 'express';
const express = require("express")
const bodyParser = require("body-parser")
const path = require("path")
const routing = require("./routing")


// frontend connection
// TODO:
const app = express();
const serverPort = 3000;//process.env.PORT || 3000;

app.get('/',(req, res) => {
    res.send('Server is ready');
});


app.use(express.static(path.join(__dirname, "../quickplate-fronted/src/App.js")))

// second way to sent to front-end
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../quickplate-fronted/src/App.js'))
})

app.use(bodyParser.urlencoded({ extended: true }))

app.use("/api", routing)

app.listen(serverPort, () => {
    console.log('Server at http://localhost:${serverPort}');
});

