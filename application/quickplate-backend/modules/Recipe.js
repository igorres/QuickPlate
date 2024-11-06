const db = require("../db")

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

    // static edit(recipe, modifyFields, values){
        
    // }

    // static delete(recipe){

    // }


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
    static search(data, callback) {
        let query = `SELECT r.recipe_id, r.difficulty_rating, r.recipe_name
                    FROM Recipe r 
                    LEFT JOIN Contain c ON r.recipe_id = c.recipe_id
                    LEFT JOIN Ingredient i ON c.ingredient_id = i.ingredient_id
                    `; // result will return recipe_id, difficulty_rating, recipe_name
        let values = [];
        let conditions = [];

         // Handle allergens (exclude recipes)
         if (data.exclude && data.exclude.length > 0) {
            conditions.push(`r.recipe_id NOT IN (
                SELECT c.recipe_id
                FROM Contain c
                JOIN Ingredient i ON c.ingredient_id = i.ingredient_id
                WHERE i.name IN (?))`);
            values.push(data.exclude);
        }

        // Handle ingredients (include recipes)
        if (data.include && data.include.length > 0) {
            conditions.push(`r.recipe_id IN (
                SELECT c.recipe_id
                FROM Contain c
                JOIN Ingredient i ON c.ingredient_id = i.ingredient_id
                WHERE i.name IN (?))`);
            values.push(data.include);
        }

        // Handle difficulty rating (easy, medium, hard)
        if (data.difficulty) {
            conditions.push(`r.difficulty_rating = ?`);
            values.push(data.difficulty);
        }


        // Handle rating (number of likes)
        if (data.rating) {
            conditions.push(`r.rating >= ?`);
            values.push(data.rating); 
        }

        // Combine all conditions
        if (conditions.length > 0) {
            query += ` WHERE ${conditions.join(' AND ')}`;
        }

        // search query
        db.connection.query(query, values, (error, result) => {
            if (error) {
                return callback(error, null);
            }
            callback(null, result); 
        });
    }

}

module.exports = Recipe;