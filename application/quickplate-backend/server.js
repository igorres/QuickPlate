const express = require("express")
const cors = require("cors")
const path = require("path")
const mysql = require("mysql2")
const {Recipe} = require("./modules/Recipe")
const {SharedRecipes} = require('./modules/SharedRecipes');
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

const whitelist = ["http://ec2-3-146-213-229.us-east-2.compute.amazonaws.com:3000"] //will need to be updated when implementing microarchetecture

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
        registerUser(req.body);
        res.end("thank you");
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
    let query = "INSERT INTO RegisteredUser (user_id, username, password, email, first_name, last_name) VALUES (10, '" +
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

app.post('/shareRecipe', (req, res) => {

    const {user_id, recipe_id} = req.body;

    if(!user_id || !recipe_id) {

        return res.status(400).json({ message: "user_id and recipe_id are required" });
    }

    const data = {user_id, recipe_id};

    db.insertRecord('Sharedrecipes', data, (error, sharedID) => {

        if(error) {

            console.error("Error sharing recipe", error);

            return res.status(500).json({ message: "Error sharing recipe", error });
        }

        res.status(200).json({ message: "Recipe shared successfully", shared_id: shareID });
    });
});

app.get('/getSharedRecipes', (req, res) => {

    const { user_id } = req.query; 

        let query = `
            SELECT sr.shared_id, sr.user_id, sr.recipe_id, sr.shared_at, 
            u.username, r.recipe_name
            FROM SharedRecipes sr
            JOIN profile u ON sr.user_id = u.user_id
            JOIN Recipe r ON sr.recipe_id = r.recipe_id`;

        const values = [];

        if (user_id) {
            query += " WHERE sr.user_id = ?";
            values.push(user_id);
            }

        query += " ORDER BY sr.shared_at DESC";

        db.connection.query(query, values, (error, results) => {
            if (error) {
                console.error("Error fetching shared recipes:", error);
                return res.status(500).json({ message: "Error fetching shared recipes", error });
                }
            res.status(200).json({ sharedRecipes: results });
        });
});

app.delete('/deleteSharedRecipe', (req, res) => {
        const { shared_id } = req.body;

        if (!shared_id) {

            return res.status(400).json({ message: "shared_id is required" });
            }

        db.deleteRecordByID('SharedRecipes', 'shared_id', shared_id, (error, result) => {
            if (error) {

                console.error("Error deleting shared recipe:", error);
                return res.status(500).json({ message: "Error deleting shared recipe", error });
                }

            res.status(200).json({ message: "Shared recipe deleted successfully", affectedRows: result });
        });
});



















