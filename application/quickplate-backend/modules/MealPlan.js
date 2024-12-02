const db = require("../db");
const tableName = "MealPlan";

class MealPlan {

    static createMealPlan(recipe_id, profile_id, callback) {

        const validateQuery = `
            SELECT 
                (SELECT COUNT(*) FROM Recipes WHERE recipe_id = ?) AS recipeExists,
                (SELECT COUNT(*) FROM Profiles WHERE profile_id = ?) AS profileExists
        `;

        db.connection.query(validateQuery, [recipe_id, profile_id], (error, results) => {
            if (error) return callback(error, null);

            const { recipeExists, profileExists } = results[0];
            if (!recipeExists || !profileExists) {
                return callback(new Error("Invalid recipe_id or profile_id"), null);
            }

            // Check if the user has reached the meal plan limit
            const limitQuery = `
                SELECT COUNT(*) AS count
                FROM ${tableName}
                WHERE profile_id = ?
            `;

            db.connection.query(limitQuery, [profile_id], (error, results) => {
                if (error) return callback(error, null);

                const recipeCount = results[0].count;
                if (recipeCount >= 7) {
                    return callback(new Error("Meal Plan limit reached"), null);
                }

                // Proceed to insert the meal plan entry
                const data = { recipe_id, profile_id };
                db.insertRecord(tableName, data, (error, result) => {
                    if (error) return callback(error, null);
                    callback(null, result);
                });
            });
        });
        
    }

    static getMealPlan(profile_id, callback) {

        const query = `
            SELECT mp.shared_recipes_id, mp.recipe_id, r.recipe_name, mp.profile_id, u.username
            FROM ${tableName} mp
            JOIN Recipes r ON mp.recipe_id = r.recipe_id
            JOIN Profiles u ON mp.profile_id = u.profile_id
            WHERE mp.profile_id = ?
            ORDER BY mp.shared_recipes_id ASC
            LIMIT 7        
        `;

        db.connection.query(query, [profile_id], (error, results) => {

            if(error) {

                return callback(error, null);

            }

            callback(null, results);
        });
            
    }

    static deleteMealPlan(shared_recipes_id, callback) {

        db.deleteRecordByID(tableName, "shared_recipes_id", shared_recipes_id, (error, result) => {

            if(error) {

                return callback(error, null);
            }

            callback(null, {message: "Meal plan entry deleted", affectedRows: result});
        
        });

    }

    static updateMealPlan(shared_recipes_id, data, callback) {

        db.updateRecordByID("MealPlan", data, {shared_recipes_id}, (error, result) => {

            if(error) {

                return callback(error, null);
            }

            callback(null, {message: "Meal plan entry updated", affectedRows: result});
        });
    
    }
}

module.exports = {MealPlan};
