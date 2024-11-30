const express = require("express")
const cors = require("cors")
const path = require("path")
const mysql = require("mysql2")
const {Recipe} = require("./modules/Recipe")

// require('dotenv').config()

const app = express(); //server declaration
const serverPort = 5000; //this server should strictly be backend!

const connection = mysql.createConnection({
    /*
     * CHANGE PER WORKING ENVIRONMENT! this only works on joseph's laptop
    */
    // host: 'localhost',
    // user: 'root',
    // password: 'Hello123',
    // database: 'quickplatedb'

    host      : "database-1.cbikui6qqjq6.us-east-2.rds.amazonaws.com",
    user      : "team06",
    password  : "team06*csc648",
    database  : "QuickPlateDB" ,
    port      : "3306"
});
connection.connect(function(error) {
    if (error) throw error;
})

const whitelist = ["http://localhost:3000"] //will need to be updated when implementing microarchetecture

const corsOptions = { //this is to let the other servers communicate with this one
  origin: function (origin, callback) {
    if (!origin || whitelist.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
}

app.use(cors(corsOptions));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post('/signup', function (req, res) {
    try {
        console.log("recieved signup info:");
        res.set("Access-Control-Allow-Origin", "*");
        console.log(req.body);
        // registerUser(req.body);
        // res.end("thank you");
        res.json({ message: "Sign up successful!" });
    } catch (error) {
        res.json({ message: "Sign up Failed" });
    }
    
})

function registerUser(userInfo) {
    let username = userInfo.email;
    let password = userInfo.password;
    let firstName = userInfo.firstName;
    let lastName = userInfo.middleName + userInfo.lastName;
    let query = "INSERT INTO registereduser (user_id, username, password, email, first_name, last_name) VALUES (10, '" +
                username + "', '" + password + "', '" + username + "', '" + firstName + "', '" + lastName + "')";
    console.log(query);
    connection.query(query, function (error, results, fields) {
        if (error) throw error;
        console.log("registered");
    })
}


app.post('/search', (req, res) => {
    // let searchTerm = req.body.searchTerm
    // Recipe.search(req.body)
    // if (searchTerm === "") {
    //     res.send("you didnt search anything! we need at least a term")
    // }
    // let query = "SELECT * FROM recipe WHERE name LIKE \'%" + searchTerm + "%\'";
    // console.log(query);
    // connection.query(query, function (error, results, fields) {
    //     if (error) throw error;
    //     console.log("searched");
    // })
    try {
        Recipe.search(req.body,
            (err, result) => {
                if (err) {
                    console.error('failed:', err);
                    return;
                }
                if(result) res.status(200).json({ message: result });

                res.status(404).json({ message: "No result found." });
            }
        )
    } catch (error) {
        res.json({ message: error });
        res.json({ message: "Error!" });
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

app.listen(serverPort, () => {
    console.log('Server at http://localhost:%d', serverPort);
});