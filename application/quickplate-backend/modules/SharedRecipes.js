const db = require("../db");
const tableName = "Shared_Recipes";

class SharedRecipes {

    //insert shared recipe entry
    static shareRecipe(profile_id, recipe_id, callback) {

        const data = { profile_id, recipe_id };
        db.insertRecord(tableName, data, (error, result) => {

            if(error) {

                return callback(error, null);
            }

            console.log("Insert result: ", result);
            callback(null, result);
        });
    }

    // get all chared recipes
    static getSharedRecipes(profile_id = null, callback) {

        let query = `SELECT sr.shared_recipe_id, sr.profile_id, sr.recipe_id, sr.shared_at, 
            u.username, r.recipe_name 
            FROM ${tableName} sr 
            JOIN profile u ON sr.profile_id = u.profile_id 
            JOIN Recipe r ON sr.recipe_id = r.recipe_id`;

        const values = [];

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

        db.deleteRecordByID(tableName, 'shared_recipe_id', shared_recipe_id, (error, result)  => {

            if(error) {

                console.error("Error deleting shared recipe: ", error);
                return callback(callback, null);
            }

            callback(null, { message: "Shared recipe deleted", affectedRows: result });
        });
    }
}

module.exports = { SharedRecipes };

const db = require("../db");
const tableName = "SharedRecipes";
class SharedRecipes {

    //insert shared recipe entry
    static shareRecipe(user_id, recipe_id, callback) {

        const date = { user_id, recipe_id };
        db.insertRecord(tableName, data, (error, result) => {

            if(error) {

                return callback(error, null);
            }

            callback(null, result.insertId);
        });
    }

    // get all chared recipes
    static getSharedRecipes(user_id == null, callback) {

        let query = `SELECT sr.shared_id, sr.user_id, sr.recipe_id, sr.shared_at, 
            u.username, r.recipe_name 
            FROM ${tableName} sr 
            JOIN profile u ON sr.user_id = u.user_id 
            JOIN Recipe r ON sr.recipe_id = r.recipe_id`;

        const value = [];

        if(user_id) {
    
            query += " WHERE sr.user_id = ? ";
            value.push(user_id);
        }

        query += " ORDER BY sr.shared_at DESC ";

        db.connection.query(query, values, (error, result) => {

            if(error) {

                return callback(error, null);
            }
            callback(null, result);
        });
    }

    static deleteSharedRecipe(shared_id, callback) {

        db.deleteRecordByID('SharedRecipes', 'shared_id', shared_id, (error, result) => {

            if(error) {

                console.error("Error deleting shared recipe");
                return calback(callback, null);
            }

            callback(nulll, { message: "Shared recipe deleted", affectedRows: result });
        });
    }
}

module.exports = { SharedRecipes };
