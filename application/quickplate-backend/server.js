const express = require("express")
const cors = require("cors")
const path = require("path")
const mysql = require("mysql2")
const jwt = require("jsonwebtoken");

// const routing = require('./routing')
// const middleware = require('./routing/middleware')
const { authenticateToken } = require('./routing/middleware')


const {Recipe} = require("./modules/Recipe")
const {User} = require("./modules/User")
const {simpleSearch, advancedSearch} = require('./modules/Search')
const {SharedRecipes} = require('./modules/SharedRecipes');
const { error } = require("console")
require('dotenv').config()

const app = express(); //server declaration
// const serverPort = 5000; //this server should strictly be backend!
const serverPort = 5001; //this server should strictly be backend! (FOR SAMMY)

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

const whitelist = [
    "http://ec2-3-146-213-229.us-east-2.compute.amazonaws.com:3000",
    "http://ec2-3-146-213-229.us-east-2.compute.amazonaws.com:5000",
    "http://localhost:5000",
    //"http://localhost:5001",
    "http://localhost:3000",
    "http://3.146.213.229:3000/", 
    //'http://3.146.213.229:5000/',
    "http://3.146.213.229:5000/"] //will need to be updated when implementing microarchetecture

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


// this is the routing path
// app.use(middleware);
// app.use("/api", middleware, routing);

app.get('/', async(req, res) => {
    try {    
        simpleSearch(null, (error, results) => {
            console.log(results);
            if (error) {
                return res.status(500).json({ message: "Error fetching data from database."});
            } else if(!results) {
                return res.status(404).json({ message: "No result found!"});
            } else {
                return res.status(200).json(results);
            }
        });
        
    } catch (error) {
        return res.status(500).json({ message: "unknow error in backend api handle."});
    }
})


app.post('/signup', function (req, res) {
    try {
        console.log("recieved signup info:");
        res.set("Access-Control-Allow-Origin", "*");
        const userData = req.body;
        if (!userData) {
            return res.status(400).json({ message: "Missing user data" });
        }
        console.log(req.body);

        userData.username = userData.email;
        
        try {
            User.create(req.body);
        } catch (error) {
            return res.status(500).json({ message: "Error creating user to the database."});
        }
        // registerUser(req.body);
        // res.end("thank you");
        res.status(201).json({ message: "Sign up successful!" });
    } catch (error) {
        return res.status(500).json({ message: "Unknow error" });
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

// app.post('/login', async function (req, res) {
//     try {
//         console.log("recieved login info:");
//         res.set("Access-Control-Allow-Origin", "*");
//         const {email, password} = req.body;
//         console.log(req.body);
//         if (!email || !password) {
//             return res.status(400).json({ message: "Missing username or password!" });
//         }
//         console.log(req.body);
        
//         try {
//             const verify = await User.verifyPassword(email, password)
//             console.log(verify)
//             if(!verify) {
//                 console.log("failed to login")
//                 return res.status(500).json({ message: "incorrect username or password!" });
//             };
            

//         } catch (error) {
//             return res.status(500).json({ message: "Error login process."});
//         }

//         res.status(201).json({ message: "Login successful!" });
//     } catch (error) {
//         return res.status(500).json({ message: "Unknow error" });
//     }
// })

app.post('/login', async function (req, res) {
    try {
        console.log("received login info:");
        res.set("Access-Control-Allow-Origin", "*");
        const {email, password} = req.body;
        console.log(req.body);

        if (!email || !password) {
            return res.status(400).json({ message: "Missing username or password!" });
        }

        let validPassword, user;
        try {
            validPassword = await User.verifyPassword(email, password)
            if(!validPassword) {
                console.log("failed to login")
                return res.status(401).json({ message: "incorrect username or password!" });
            }
        } catch (error) {
            console.error("Error during password verification:", error);
            return res.status(500).json({ message: "Error login process."});
        }

        try {
            user = await User.getUserInfo(email);
            if(!user) {
                console.error("User info not found");
                return res.status(500).json({ message: "Error fetching user info"});
            }
            // console.log(user);
        } catch (error) {
            console.error("Error during user info fetch:", error);
            return res.status(500).json({ message: "Error retrieve user info."});
        }

        // THIS PRINTS OUT
        console.log("User Data: ", user);
        const payload = {
            // id: user.user_id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: email,
        };
        const secret = process.env.JWT_SECRET;
        if (!secret) {
            console.error("JWT_SECRET is not defined .env");
            return res.status(500).json({ message: "Server configuration error" });
        }
        //const options = { expiresIn: "12" };
        const token = jwt.sign(payload, secret);

        res.status(200).json({
            message: "Login successful!",
            token: token,
            userInfo: { user_id: user.user_id, firstName: user.firstName, lastName: user.lastName}
        });
    } catch (error) {
        console.error("Error in login route:", error);
        return res.status(500).json({ message: "Unknown error" });

    }
})

 // STILL WORKING ON THIS
app.post('/UploadRecipe', (req, res) => {
    try{
        console.log("Received recipe data:", req.body); // Log request body
        console.log("recieved login info:");
        res.set("Access-Control-Allow-Origin", "*");
        const recipeData = req.body;
        console.log(recipeData);
        if(!recipeData){
            return res.status(400).json({ message: "Missing Recipe Details!" });
        }

        console.log(req.body);
        try {
            Recipe.create(recipeData);
        } catch (error) {
            return res.status(500).json({ message: "Error creating recipe to the database."});
        }
    
        res.status(201).json({ message: "Added recipe successful!" });
    } catch (error){
        return res.status(500).json({ message: "Unknow error" });
    }
})

// // incomplete, this is just the hard coding
// app.get('/profile', function (req,res) {
//     try {
//         console.log("fetching profile info:");
//         res.set("Access-Control-Allow-Origin", "*");
//         console.log("data from client: \n" );

//         // const email = req.body;
//         // console.log(email)
//         // try{
//         //     const userData = User.getUserInfo(email);
//         //     console.log(email)
//         // } catch(error){
//         //     return res.status(500).json({ message: "Error info process."});
//         // }
//         // // console.log(req.query);
        
//         res.status(201).json({ name: "John Doe" });
//     } catch (error) {
//         return res.status(500).json({ message: "Unknow error" });
//     }
// })

app.get('/profile', authenticateToken, async (req,res) => {
    try {
        const userId = req.user.user_id;
        if(!userId){
            return res.status(400).json({ message: "User id missing in token." })
        }
        const profile = await User.verifyPassword(userId)
        res.status(200).json(profile);
    } catch (error) {
        console.error("Error fetching profile..", error.message);
        return res.status(500).json({ message: "Unknown error with authenticateToken" });
    }
})


app.get("/recommendedRecipes", (req, res) => {
    try {
        console.log("getting recipe")
        let extendData = null;
        
        // if(req.body) {
        //     extendData = req.body
        // }

        // TODO:
        // implement new algorithm display 8 recommend recipes
        simpleSearch(extendData, (err, result) => {
            if (err) {
                console.error('failed:', err);
                return;
            }
            if(result) return res.status(200).json(result);

            return res.status(404).json({ message: "No result found." });
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Error in finding recommendedRecipes." });
    }
})

app.get("/tendingRecipes", (req, res) => {
    try {
        console.log("getting recipe")
        let extendData = null;
        
        // if(req.body) {
        //     extendData = req.body
        // }

        // TODO:
        // implement new algorithm display 8 tending recipes
        simpleSearch(extendData, (err, result) => {
            if (err) {
                console.error('failed:', err);
                return;
            }
            if(result) return res.status(200).json(result);

            return res.status(404).json({ message: "No result found." });
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Error in finding recommendedRecipes." });
    }
})

app.get('/search', (req, res) => {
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
        const data = req.query;
        console.log("Enter search method")
        console.log(data);

        // TODO:
        // change below function with actual code. 
        // this is just for the test
        /////////////////////////////////////////////////////
        simpleSearch(null, (err, result) => {
            console.log(result)
            if (err) {
                console.error('failed:', err);
                return;
            }
            if(result) return res.status(200).json(result);

            return res.status(404).json({ message: "No result found." });
        })
        ///////////////////////////////////////////////////////
        // res.status(200).json({ message: "result found." });

    } catch (error) {
        res.json({ message: error });
        res.json({ message: "Error!" });
    }
})

app.get('/image', (req, res) => {
    
    try {
        console.log("Enter find image method")
        const recipeImageName = req.query.recipe_id;
        console.log(recipeImageName);
        const fileName = `${recipeImageName}.jpg`; //uncomment this one
        // const fileName = 'recipe_id.jpg'; // comment this one
        const filePath = path.join(__dirname, '../image-library/recipe-image', fileName);
        return res.sendFile(filePath);
    } catch (error) {
        return res.status(500).json({ message: "Error fetch image", error });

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



















