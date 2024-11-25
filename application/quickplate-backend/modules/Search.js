const db = require("../db");


function simpleSearch(data, callback) { // only handle emty search input
    if (data) {
        return advancedSearch(data, callback);
    }
    let query = `SELECT r.recipe_id, r.difficulty_rating, r.recipe_name
                FROM Recipe r 
                ORDER BY r.difficulty_rating DESC
                `;
    try {
        return db.connection.query(query); 
    } catch (error) {
        console.error("Error in simpleSearch:", error);
        return false;
    }
}

function advancedSearch(data, callback) {
    let query = `SELECT r.recipe_id, r.difficulty_rating, r.recipe_name
                FROM Recipe r 
                `; // result will return recipe_id, difficulty_rating, recipe_name
                // LEFT JOIN Contain c ON r.recipe_id = c.recipe_id
                // LEFT JOIN Ingredient i ON c.ingredient_id = i.ingredient_id
    let values = [];
    let conditions = [];

     // Handle allergens (exclude recipes)
     if (data.exclude && data.exclude.length > 0) {
        conditions.push(`NOT EXISTS (
            SELECT c.recipe_id
            FROM Contain c
            JOIN Ingredient i ON c.ingredient_id = i.ingredient_id
            WHERE LOWER(i.name) IN (?)
            AND c.recipe_id = r.recipe_id)`);
        values.push(data.exclude);
    }

    // Handle ingredients (include recipes)
    if (data.include && data.include.length > 0) {
        conditions.push(`EXISTS (
            SELECT c.recipe_id
            FROM Contain c
            JOIN Ingredient i ON c.ingredient_id = i.ingredient_id
            WHERE LOWER(i.name) IN (?)
            AND c.recipe_id = r.recipe_id)`);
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

    // handle ordering
    query += ` ORDER BY `
    if (data.rating) {
        query += `r.difficulty_rating DESC, `
    }
    query += `r.recipe_id ASC`

    // search query
    db.connection.query(query, values, (error, result) => {
        if (error) {
            return callback(error, null);
        }
        callback(null, result); 
    });
}


function searchIngredientID(ingredientArray) {
    ingredID = [];


    return ingredID;
}