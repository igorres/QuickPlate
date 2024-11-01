const db = require("../db")

const fields = ['author', 'instructions', 'calories', 'difficulty_rating', 'recipe_name'];

class Recipe{
    constructor(recipe_id, author, instructions, calories, difficulty_rating, recipe_name){
        this.recipe_id = recipe_id;
        this.author = author;
        this.instructions = instructions;
        this.calories = calories;
        this.difficulty_rating = difficulty_rating;
        this.recipe_name = recipe_name;
    }

    static create(author, instructions, ingredients, calories, difficulty_rating, recipe_name){
        let sql = "INSERT INTO Recipe (author, instructions, calories, difficulty_rating, recipe_name) VALUES (?, ?, ?, ?, ?)";
    
        db.query(sql, [author, instructions, calories, difficulty_rating, recipe_name], (error, result) => {
            if (error) {
                return false;
            }
            return true;
            
        })
    }

    static edit(recipe, modifyFields, values){
        
    }

    static delete(recipe){

    }

}

module.exports = Recipe;