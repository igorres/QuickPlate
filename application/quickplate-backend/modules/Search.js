//const db = require("../db");

/**
 * Search for recipes with optional filters and pagination.
 * @param {string} input - The search term for recipe names.
 * @param {object} filters - Optional filters (e.g., include, exclude, difficulty, rating).
 * @param {number} offset - The starting index for pagination (default: 1).
 * @param {function} callback - Callback function to handle the results or errors.
 */
/*
function searchRecipes(input, filters = {}, offset = 1, callback) {
    const limit = 10; // Number of recipes per page
    const conditions = [];
    const values = [];

    // Base queries
    let query = `SELECT r.recipe_id, r.difficulty_rating, r.recipe_name FROM Recipe r`;
    let countQuery = `SELECT COUNT(*) AS total_count FROM Recipe r`;

    // Validate input type
    if (typeof input !== "string" && input !== undefined) {
        callback(new Error("Invalid input type"), null);
        return;
    }

    // Add input search term to conditions
    if (input) {
        conditions.push(`LOWER(r.recipe_name) LIKE ?`);
        values.push(`%${input.toLowerCase()}%`);
    }

    // Add filters for ingredients to include
    if (filters.include?.length > 0) {
        const placeholders = filters.include.map(() => "?").join(", ");
        conditions.push(`EXISTS (
            SELECT 1
            FROM contains c
            JOIN ingredients i ON c.ingredients_id = i.ingredients_id
            WHERE LOWER(i.name) IN (${placeholders})
            AND c.recipe_id = r.recipe_id
        )`);
        values.push(...filters.include.map((ingredient) => ingredient.toLowerCase()));
    }

    // Add filters for ingredients to exclude
    if (filters.exclude?.length > 0) {
        const placeholders = filters.exclude.map(() => "?").join(", ");
        conditions.push(`NOT EXISTS (
            SELECT 1
            FROM contains c
            JOIN ingredients i ON c.ingredients_id = i.ingredients_id
            WHERE LOWER(i.name) IN (${placeholders})
            AND c.recipe_id = r.recipe_id
        )`);
        values.push(...filters.exclude.map((ingredient) => ingredient.toLowerCase()));
    }

    // Add difficulty filter
    if (filters.difficulty) {
        conditions.push(`LOWER(r.difficulty_rating) = ?`);
        values.push(filters.difficulty.toLowerCase());
    }

    // Add minimum rating filter
    if (filters.rating) {
        conditions.push(`r.rating >= ?`);
        values.push(filters.rating);
    }

    // Append conditions to queries
    if (conditions.length > 0) {
        const whereClause = ` WHERE ${conditions.join(" AND ")}`;
        query += whereClause;
        countQuery += whereClause;
    }

    // Add pagination to the query
    query += ` ORDER BY r.difficulty_rating ASC, r.recipe_name ASC LIMIT ? OFFSET ?`;
    values.push(limit, (offset - 1) * limit); // Adjust the offset to start from 0-based index for SQL

    // Execute the count query to get total results
    db.connection.query(countQuery, values.slice(0, -2), (countError, countResult) => {
        if (countError) {
            console.error("Error executing count query:", countError);
            callback(countError, null);
            return;
        }

        const totalCount = countResult[0]?.total_count || 0;
        const totalPages = Math.ceil(totalCount / limit);

        // Execute the main query for paginated results
        db.connection.query(query, values, (queryError, queryResult) => {
            if (queryError) {
                console.error("Error executing search query:", queryError);
                callback(queryError, null);
                return;
            }

            // Return metadata and search results
            callback(null, {
                success: true,
                total_count: totalCount,
                total_pages: totalPages,
                current_page: Math.floor((offset - 1) / limit) + 1, // Adjust page number
                data: queryResult,
                message: queryResult.length > 0 ? "Recipes found." : "No matching recipes found."
            });
        });
    });
}

module.exports = {
    searchRecipes,
};
*/

// ================= OLD CODE FROM BACKUP2 ========================


const { query } = require("express");
const db = require("../db");
// const conversion = require("./Conversion");
const conversion = require("./Conversion");

function simpleSearch(data, callback) { // only handle emty search input
    // console.log('in simple\n')
    // if (data !== null) {
    //     advancedSearch(data, (error, result) => {
    //         if (error) {
    //             console.log("error in advanced search result.\n");
    //             callback(error, null)
    //         }
    //         callback(null, result);
    //     });
    // }

    console.log(' going in simple query\n')
    let query = `SELECT r.recipe_id, r.difficulty_rating, r.recipe_name, r.prepTime, r.cookTime, r.likes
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
        callback(error, null)
    }
}

function advancedSearch(data, callback) {
    let query = `SELECT r.recipe_id, r.difficulty_rating, r.recipe_name, r.prepTime, r.cookTime, r.likes
                FROM Recipe r 
                `; // result will return recipe_id, difficulty_rating, recipe_name
                // LEFT JOIN Contain c ON r.recipe_id = c.recipe_id
                // LEFT JOIN Ingredient i ON c.ingredient_id = i.ingredient_id
    let values = [];
    let conditions = [];

    console.log('create query\n')

    // Handle recipe name
    if (data.query && data.query.length > 0) {
        conditions.push(`
            LOWER(r.recipe_name) = ?
            `
        );
        values.push(data.query.toLowerCase());
    }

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
    if (data.difficultyLevel) {
        conditions.push(`LOWER(r.difficulty_rating) = ?`);
        values.push(data.difficultyLevel.toLowerCase());
    }

    // Handle minutes for cook time
    if (data.timeFilter === '< 15 minutes') {
        conditions.push(`r.cookTime < 15`)
    } else if (data.timeFilter === '> 15 minutes') {
        conditions.push(`r.cookTime > 15`)
    }

    // Handle rating (number of likes)
    // if (data.ratingsFilter) {
    //     conditions.push(`r.rating >= ?`);
    //     values.push(data.rating); 
    // }

    // Combine all conditions
    if (conditions.length > 0) {
        query += ` WHERE ${conditions.join(' AND ')}`;
    }

    // handle ordering
    query += ` ORDER BY `
    if (data.ratingsFilter) {
        query += `r.likes DESC, `
    }
    query += `r.recipe_id ASC `

    if (data.offset > 0) {
        query += `LIMIT 10 OFFSET ${data.offset}`
    }

    // console.log('sending query\n')
    // console.log(query)
    // console.log(values)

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
    
    db.connection.query(query, [value], (err, res) => {
        if (err) {
            callback(err,null);
        }
        console.log("Query result:", res);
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
//=============END OLD CODE====================
