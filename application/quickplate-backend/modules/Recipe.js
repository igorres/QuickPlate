const db = require("../db")
// const s = require('./Search')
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
    Parameters: data = [recipe:[info for recipe table, example in #fieldMap], 
                       ingredient: [ ['egg', 20, 'kg' ], ['suger', 10, 'g'] ] ]
    return: boolean value or throw error
    */
    static create(data){
        // const tableName = 'RegisteredUser';
        const recipeINFO = this.#mapToDatabaseFields(data.recipeINFO);
        const ingredientINFO = data.ingredientINFO;
        const recipeID = -1;
        
        // insert record to recipe table
        db.insertRecord(tableName, userData, (error, result) => {
            if (error) {
                new Error("Insert Recipe table failed! \n");
            }
            recipeID = result; 
        });

        if(recipeID<0) throw new Error("Failed to get the recipe id, unknow error.\n");
        Search 
        // insert record to contain table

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