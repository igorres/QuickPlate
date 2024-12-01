const {SharedRecipes} = require('../modules/SharedRecipes');
const db = require('../db');

async function testShareRecipe() {

    console.log("Running testShareRecipe");

    const profile_id = 1;
    const recipe_id = 101;

    return new Promise((resolve) => {

        SharedRecipes.shareRecipe(profile_id, recipe_id, (error, result) => {

            if(error) {

                console.log("Error in testShareRecipe: ", error);
                resolve({test: "testShareRecipes", success: false, error});

            } else {

                console.log("Shared recipe successful with id: ", result);
                resolve({test: "testShareRecipe", success: true, shared_recipe_id: result});

            }

        });

    });

}

async function runTests() {

    const results = [];

    results.push(await testShareRecipe());

    result.push(await testShareRecipe());

    console.log("Results: ", results);

    db.sonnection.end(() => {

        console.log("DB connection closed");
    });
}

runTests();
