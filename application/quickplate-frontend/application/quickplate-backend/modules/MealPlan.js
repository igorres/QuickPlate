const db = require("../db");
const tableName = "MealPlan";

class MealPlan {

    static addRecipeToMealPlan(recipe_id, meals, callback) {
            const data = { recipes: recipe_id, meals };

            // Insert the new recipe into the MealPlan table
            db.insertRecord(tableName, data, (error, result) => {
                if (error) return callback(error, null);
                callback(null, { message: "Recipe added to meal plan", mealPlan_id: result });
            });
        }

        // Fetch all recipes in the meal plan
        static getMealPlan(callback) {
            
            console.log("Callback recieved: ", typeof callback);

            const query = `
                SELECT mp.mealPlan_id, mp.recipes, mp.meals, r.recipe_name
                FROM ${tableName} mp
                JOIN Recipe r ON mp.recipes = r.recipe_id
                ORDER BY mp.mealPlan_id ASC
            `;

            db.connection.query(query, [], (error, results) => {
                if (error) return callback(error, null);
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
