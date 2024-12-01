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
    static async create(data){
        // const tableName = 'RegisteredUser';
        let recipeINFO = this.#mapToDatabaseFields(data.recipeINFO);
        let ingredientINFO = data.ingredientINFO;
        let recipeID = -1;
        let ListOfIngredientINFO = [];
        
        try{
            // reform ingredient info struct for insert contain table and get total calories
            const totalCaloriesAndContainTableVar = await new Promise((resolve, reject) => {
                search.getIngredientID(ingredientINFO, (error, result) => {
                    if (error) {
                        reject(new Error("Get ingredient id failed!"));
                    }
                    resolve(result);
                });
            })

            recipeINFO.calories = totalCaloriesAndContainTableVar.totalCalories;
            ListOfIngredientINFO = totalCaloriesAndContainTableVar.containTableVar;

            // insert record to recipe table
            recipeID = await new Promise((resolve, reject) => {
                db.insertRecord(tableName, recipeINFO, (error, result) => {
                    if (error) {
                        reject( new Error("Insert Recipe table failed! \n"));
                    }
                    resolve(result);
                });
            });
            

            if(recipeID<0) throw new Error("Failed to get the recipe id, unknow error.\n");
        
            // insert record to contain table
            ListOfIngredientINFO = ListOfIngredientINFO.map( row => {
                row[0]= recipeID;
                return row;
            });

            await new Promise((resolve, reject) => {
                db.insertContain(ListOfIngredientINFO, (error, result) => {
                    if (error) {
                        reject(new Error("Insert Contain table failed! \n"));
                    }
                    resolve(result);
                });
            });

            return true;

        } catch (error){
            console.error(error);
            throw new Error('failed to create cecipe');
        }
    }

    static edit(recipe, modifyFields, values){
        
    }

    static delete(recipe){

    }
    

}

module.exports = {Recipe};