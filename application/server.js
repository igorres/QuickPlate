const express = require("express")
const bodyParser = require("body-parser")
const path = require("path")

const app = express(); //server declaration
const serverPort = 3000;


app.use(express.static(path.join(__dirname, 'pages'))); 
app.engine('html', require('ejs').renderFile);
app.use(express.json());
app.use(express.urlencoded({ extended: true })); //allows communication through request and response in pages

// main page
app.get('/', (req, res) => {
    res.render('index.html')
})

app.get('/register', (req, res) => {
    res.render('SignUp.html')
})

app.get('/signup', (req, res) => {
    res.redirect('/register')
})

app.post('/register', (req, res) => {
    let email = req.body.email
    let password = req.body.password
    if (email && password) {
        let response = "info submitted: " + email + " for email, " + password + " for password"
        res.send(response)
    } else {
        res.send("error")
    }
    
})

app.post('/search', (req, res) => {
    let searchTerm = req.body.searchTerm
    if (searchTerm === "") {
        res.send("you didnt search anything! we need at least a term")
    }
    let sqlSearch = "SELECT * FROM recipes WHERE name LIKE \'%" + searchTerm + "%\'";
    let ingredientList = []
    ingredientList = req.body.ingredientList
    if (!(ingredientList.length === 0)) {
        sqlSearch = sqlSearch + " AND " //TODO
    }

})

function sortRecipes(recipeOne, recipeTwo) {
    if (recipeOne.rating < recipeTwo.rating) {
        return -1
    } else if (recipeOne.rating === recipeTwo.rating) {
        return 0
    } else {
        return 1
    }
}


//app.use(bodyParser.urlencoded({ extended: true }))

app.listen(serverPort, () => {
    console.log('Server at http://localhost:%d', serverPort);
});

