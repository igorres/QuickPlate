const db = require("../db");
const tableName = "Shared_Recipes";
const {connection} = require("../db");

class SharedRecipes {

    //insert shared recipe entry
    static shareRecipe(profile_id, recipe_id, callback) {

        const data = { profile_id, recipe_id };
        db.insertRecord(tableName, data, (error, result) => {

            if(error) {

                return callback(error, null);
            }

            db.connection.query(query, values, (error, result) => {

                console.log("Insert result:", result); // Log the result

                if (error) {

                    return callback(error, null);

                }

                callback(null, result.insertId);

            });

            callback(null, result.insertId);
        });
    }

    // get all chared recipes
    static getSharedRecipes(profile_id = null, callback) {

        let query = `SELECT sr.shared_recipe_id, sr.profile_id, sr.recipe_id, sr.shared_at, 
            u.username, r.recipe_name 
            FROM ${tableName} sr 
            JOIN profile u ON sr.profile_id = u.profile_id 
            JOIN Recipe r ON sr.recipe_id = r.recipe_id`;

        const value = [];

        if(profile_id) {
    
            query += " WHERE sr.profile_id = ? ";
            value.push(profile_id);
        }

        query += " ORDER BY sr.shared_at DESC ";

        db.connection.query(query, values, (error, result) => {

            if(error) {

                return callback(error, null);
            }
            callback(null, result);
        });
    }

    static deleteSharedRecipe(shared_recipe_id, callback) {

        db.deleteRecordByID('Shared_Recipes', 'shared_recipe_id', shared_recipe_id, (error, result) => {

            if(error) {

                console.error("Error deleting shared recipe");
                return callback(callback, null);
            }

            callback(nulll, { message: "Shared recipe deleted", affectedRows: result });
        });
    }
}

module.exports = { SharedRecipes };
