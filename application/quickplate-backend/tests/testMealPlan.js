const { MealPlan } = require("../modules/MealPlan");
const db = require("../db");

const testMealPlan = async () => {
    console.log("Starting MealPlan tests...");

    const profile_id = 1; // Test user
    const recipe_id = 101; // Test recipe
    const new_recipe_id = 102; // New recipe for update test
    let mealPlanId = null; // To store the inserted meal plan entry ID

    const results = []; // To store test results

    // Test 1: Add to Meal Plan
    try {
        console.log("Test 1: Add to Meal Plan...");
        await new Promise((resolve) => {
            MealPlan.createMealPlan(recipe_id, profile_id, (error, result) => {
                if (error) {
                    console.error("Add to Meal Plan Error:", error.message);
                    results.push({ test: "Add to Meal Plan", success: false, error: error.message });
                    return resolve();
                }
                console.log("Meal Plan Added:", result);
                mealPlanId = result.meal_plan_id; // Store the inserted ID
                results.push({ test: "Add to Meal Plan", success: true, mealPlanId });
                resolve();
            });
        });
    } catch (error) {
        console.error("Unexpected Error:", error);
    }

    // Test 2: Fetch Meal Plan
    try {
        console.log("Test 2: Fetch Meal Plan...");
        await new Promise((resolve) => {
            MealPlan.getMealPlan(profile_id, (error, mealPlans) => {
                if (error) {
                    console.error("Fetch Meal Plan Error:", error.message);
                    results.push({ test: "Fetch Meal Plan", success: false, error: error.message });
                    return resolve();
                }
                console.log("Fetched Meal Plans:", mealPlans);
                results.push({ test: "Fetch Meal Plan", success: true, mealPlans });
                resolve();
            });
        });
    } catch (error) {
        console.error("Unexpected Error:", error);
    }

    // Test 3: Update Meal Plan
    try {
        if (mealPlanId) {
            console.log("Test 3: Update Meal Plan...");
            await new Promise((resolve) => {
                const updateData = { recipe_id: new_recipe_id }; // New recipe for update
                MealPlan.updateMealPlan(mealPlanId, updateData, (error, result) => {
                    if (error) {
                        console.error("Update Meal Plan Error:", error.message);
                        results.push({ test: "Update Meal Plan", success: false, error: error.message });
                        return resolve();
                    }
                    console.log("Meal Plan Updated:", result);
                    results.push({ test: "Update Meal Plan", success: true });
                    resolve();
                });
            });
        }
    } catch (error) {
        console.error("Unexpected Error:", error);
    }

    // Test 4: Delete Meal Plan
    try {
        if (mealPlanId) {
            console.log("Test 4: Delete Meal Plan...");
            await new Promise((resolve) => {
                MealPlan.deleteMealPlan(mealPlanId, (error, result) => {
                    if (error) {
                        console.error("Delete Meal Plan Error:", error.message);
                        results.push({ test: "Delete Meal Plan", success: false, error: error.message });
                        return resolve();
                    }
                    console.log("Meal Plan Deleted:", result);
                    results.push({ test: "Delete Meal Plan", success: true });
                    resolve();
                });
            });
        }
    } catch (error) {
        console.error("Unexpected Error:", error);
    }

    // Final Results
    console.log("MealPlan Tests Completed. Results:", results);

    // Clean up and close DB connection
    db.connection.end(() => {
        console.log("Database connection closed.");
    });
};

// Run the tests
testMealPlan();

