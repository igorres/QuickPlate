const { query } = require("express");
const db = require("../db");
// const conversion = require("./Conversion");
const conversion = require("./Conversion");


function simpleSearch(data, callback) { // only handle emty search input
    // console.log('in simple\n')
    if (data) {
        advancedSearch(data, (error, result) => {
            if (error) {
                throw new Error("error in advanced search result.\n");
            }
            return result;
        });
    }

    // console.log('in simple query\n')
    let query = `SELECT r.recipe_id, r.difficulty_rating, r.recipe_name
                FROM Recipe r 
                ORDER BY r.difficulty_rating DESC
                `;
    try {
        
        db.connection.query(query, (error,result) => {

            // console.log('in simple search result\n')
            if(error) {
                callback(error, null);
            }
            callback(null, result);
        }); 
    } catch (error) {
        console.error("Error in simpleSearch:", error);
        throw new Error("error in simple search result.\n");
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

    console.log('create query\n')

     // Handle allergens (exclude recipes)
     if (data.exclude && data.exclude.length > 0) {
        conditions.push(`NOT EXISTS (
            SELECT c.recipe_id
            FROM contains c
            JOIN ingredients i ON c.ingredients_id = i.ingredients_id
            WHERE LOWER(i.name) IN (?)
            AND c.recipe_id = r.recipe_id)`);
        values.push(data.exclude);
    }

    // Handle ingredients (include recipes)
    if (data.include && data.include.length > 0) {
        conditions.push(`EXISTS (
            SELECT c.recipe_id
            FROM contains c
            JOIN ingredients i ON c.ingredients_id = i.ingredients_id
            WHERE LOWER(i.name) IN (?)
            AND c.recipe_id = r.recipe_id)`);
        values.push(data.include);
    }

    // Handle difficulty rating (easy, medium, hard)
    if (data.difficulty) {
        conditions.push(`LOWER(r.difficulty_rating) = ?`);
        values.push(data.difficulty.toLowerCase());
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

    console.log('sending query\n')
    console.log(query)
    console.log('\n'+values)
    // search query
    db.connection.query(query, values, (error, result) => {

        if (error) {
            console.log('error in search ' + error);
            callback(error, null);
        }
        // console.log(result);
        callback(null, result); 
    });
    // const [results] = await db.connection.query(query, values);
    // console.log(results);
    // return results;
}

/*
 @para: ingredientArray: [ ['egg', 20, 'kg' ], ['suger', 10, 'g'] ]
 @return:  total calores, ingredientArray contain ID
*/
function getIngredientIDAndTotalCalories(ingredientArray, callback) {
    let results = [];
    let totalCalories = 0;
    const ingredientNames = ingredientArray.map(item => item[0].toLowerCase());
    // console.log(ingredientNames);


    let query = `SELECT i.ingredients_id, i.name, i.calories
                FROM ingredients i 
                WHERE LOWER(i.name) IN (?)
                `

    try {
        // let rows = [];
        db.connection.query(query, [ingredientNames], (err, res) => {
            if (err) {
                throw new Error("can't get the ingredient id in create recipe.\n");
            }
            // console.log(res) // result had return
            // console.log(ingredientArray);

            res.forEach(row => {
                // console.log(row)
                // Find and remove the matched ingredient from the ingredientArray
                const matchIndex = ingredientArray.findIndex(
                    item => item[0].toLowerCase() === row.name.toLowerCase()
                );
                console.log(matchIndex)        
    
                if (matchIndex > -1) {
                    const [name, amount, units] = ingredientArray.splice(matchIndex, 1)[0];
    
                    // caluclate total calories
                    let calories = row.calories * conversion.Conversion.convert(amount, units);
                    totalCalories += calories;
    
                    // formating contain table values
                    results.push([
                        -1,
                        row.ingredients_id,
                        amount,
                        units
                    ]);
                    // console.log('middle return results: ' + results);
                }
            });
            // console.log('totalCalories results: ' + totalCalories);
            // console.log(ingredientArray);
            ingredientArray.forEach(async row => {
                const [name, amount, units] = row;
                const id = await db.insertIngredient(name);
                
                results.push([
                    -1,
                    id,
                    amount,
                    units
                ]);
            })
            callback(null, {totalCalories: totalCalories, containTableVar: results});
        });
        
    } catch (error) {
        console.error('Error fetching ingredient IDs:', error);
        callback(error ,null);
    }
}

/**
 * 
 * @param {*} ingredientName: 'egg'
 */
function getIngredientID(ingredientName, callback) {
    const name = ingredientName.toLowerCase();

    let query = `SELECT i.ingredients_id, i.name
                FROM ingredients i 
                WHERE LOWER(i.name) IN (?)
                `
    try {
        db.connection.query(query, name, async (err, res) => {
            if (err) {
                callback(err, null);
            }
            
            if (res.length > 0) {
                const id = await db.insertIngredient(name);
                callback(null, id);
            }
            callback(null, res.ingredients_id);
        });
        
    } catch (error) {
        console.error('Error fetching ingredient IDs:', error);
        callback(error ,null);
    }
}

function getDataBySpecifyColumn(tableName, column, value, callback) {

    const query = `
                SELECT *
                FROM ${tableName} 
                WHERE ${column} = ?;
    `
    
    db.connection.query(query, value, (err, res) => {
        if (err) {
            callback(err,null);
        }
        callback(null,res);
    })

}

function getAllIngredientInRecipe(recipe_id,callback) {
    const query = `
                SELECT c.contains_id, i.name, c.amount, c.units, i.calories
                FROM contains c
                JOIN ingredients i on c.ingredients_id = i.ingredients_id
                WHERE recipe_id = ? ;
    `
    db.connection.query(query, recipe_id, (err, res) => {
        if (err) {
            callback(err,null);
        }
 
        callback(null, res);
    })
}

function getTotalCalories(recipe_id, callback) {
    const query = `
                SELECT c.amount, c.units, i.calories
                FROM contains c
                JOIN ingredients i on c.ingredients_id = i.ingredients_id
                WHERE recipe_id = ? ;
    `

    db.connection.query(query, recipe_id, (err, res) => {
        if (err) {
            callback(err,null);
        }
        let totalCalories = 0;
        // res.push({amount: 2, units:'kg', calories: '10'})

        for (const term of res){
            if (term.calories >= 0) {
                let calories = term.calories * conversion.Conversion.convert(term.amount, term.units);
                // console.log(term)
                // console.log(term.calories)
                // console.log(conversion.Conversion.convert(term.amount, term.units))
                totalCalories += calories;
            }
        }
        callback(null, totalCalories);
    })
}


module.exports = {
    simpleSearch, 
    advancedSearch, 
    getIngredientID,
    getAllIngredientInRecipe,
    getTotalCalories,
    getIngredientIDAndTotalCalories, 
    getDataBySpecifyColumn
};
