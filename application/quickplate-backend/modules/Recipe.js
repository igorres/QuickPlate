const db = require("../db")
const search = require('./Search')
const tableName = 'Recipe';

const fields = ['author', 'instructions', 'calories', 'difficulty_rating', 'recipe_name'];

class Recipe{
    // constructor(recipe_id, author, instructions, calories, difficulty_rating, recipe_name){
    //     this.recipe_id = recipe_id;
    //     this.author = author;
    //     this.instructions = instructions;
    //     this.calories = calories;
    //     this.difficulty_rating = difficulty_rating;
    //     this.recipe_name = recipe_name;
    // }

    // static create(data){
    //     let sql = "INSERT INTO Recipe (author, instructions, calories, difficulty_rating, recipe_name) VALUES (?, ?, ?, ?, ?)";
    
        
    // }
    static #fieldMap = {
        recipeID: 'recipe_id', // input: userID, output: user_id
        author: 'author',
        instructions: 'instructions',
        calories: 'calories',
        difficulty_rating: 'difficulty_rating',
        recipe_name: 'recipe_name'
    };

    static #mapToDatabaseFields(data) {
        let mapping = {};
        for (let [key, value] of Object.entries(data)) {
            // Map the key to the database field name or keep the original key
            const dbKey = this.#fieldMap[key] || key;
            mapping[dbKey] = value;
        }
        return mapping;
    }

    /*
    @Parameters: data = [recipeINFO:[info for recipe table, example in #fieldMap], 
                       ingredientINFO: [ ['egg', 20, 'kg' ], ['suger', 10, 'g'] ] ]
    @return: boolean value or throw error
    */
    static create(data){
        // const tableName = 'RegisteredUser';
        let recipeINFO = this.#mapToDatabaseFields(data.recipeINFO);
        let ingredientINFO = data.ingredientINFO;
        let recipeID = -1;
        let ListOfIngredientINFO = [];
        
        // reform ingredient info struct for insert contain table and get total calories
        search.getIngredientID(ingredientINFO, (error, result) => {
            if (error) {
                throw new Error("Get ingredient id failed! \n");
            }
            
            recipeINFO.value["calories"] = result.totalCalories;
            ListOfIngredientINFO = result.containTableVar;
        });

        // insert record to recipe table
        db.insertRecord(tableName, recipeINFO, (error, result) => {
            if (error) {
                throw new Error("Insert Recipe table failed! \n");
            }
            recipeID = result; 
        });

        if(recipeID<0) throw new Error("Failed to get the recipe id, unknow error.\n");
    
        // insert record to contain table
        ListOfIngredientINFO = ListOfIngredientINFO.map( row => {
            row[0]= recipeID;
            return row;
        });
        db.insertContain(ListOfIngredientINFO, (error, result) => {
            if (error) {
                throw new Error("Insert Contain table failed! \n");
            }
        });

        return;
    }

    static edit(recipe, modifyFields, values){
        
    }

    static delete(recipe){

    }


    /*
    SELECT * FROM Recipe WHERE name LIKE ? OR ingredients LIKE  ? ;

    SELECT Recipe.* 
    FROM Recipe 
    JOIN RatingSystem ON Recipe.recipe_id = RatingSystem.recipe_id
    JOIN SearchFilter ON Recipe.recipe_id = SearchFilter.recipe_id
    WHERE SearchFIlter.keyword LIKE ?
        AND RatingSystem.likes >= ?
    ORDER BY RatingSystem.likes DESC

    data = {
        exclude={'f1','f2'}
        include={'f3','f4'}
        difficulty={'easy'}
        rating={300}

    }
    */
    

}

module.exports = {Recipe};