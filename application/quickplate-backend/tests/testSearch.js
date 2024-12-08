const search = require('../modules/Search'); 
const db = require('../db');

// Test 1: Simple Search
function testSimpleSearch() {

    return new Promise((resolve) => {
        search.simpleSearch(null, (error, results) => {
            if (error) {
                resolve(error);
            } else {
                resolve(results);
            }
        });
    })
    
}

// Test 2: Advanced Search
function testAdvancedSearch() {
    const searchCriteria = {
        include: ['suger', 'flour'],
        exclude: ['peanut'],
        difficulty: 'easy'
    };
    return new Promise((resolve) => {
        search.advancedSearch(searchCriteria, (error, results) => {
            if (error) {
                console.log("failed to get the results");
                resolve(error);
            } else {
                // console.log(results);
                resolve(results);
            }
        });
    })
}

// Test 3: getIngredientID
function testGetIngredientID() {
    const ingredientArray = [
        ['Sugar', 100, 'g'],
        ['Flour', 200, 'g']
        // ['UnknownIngredient', 50, 'grams']
    ];
    return new Promise((resolve) => {
        search.getIngredientID(ingredientArray, (error, results) => {
            if (error) {
                resolve({ test: 'Get Ingredient ID', error });
            } else {
                console.log(results.containTableVar)
                resolve({ test: 'Get Ingredient ID: ', results });
            }
        });
    });
}

function testGetTotalCalories() {
    return new Promise((resolve) => {
        search.getTotalCalories(1, (error, results) => {
            if (error) {
                resolve({ test: 'Get Calories failed', error });
            } else {
                console.log(results)
                resolve( results );
            }
        });
    });
}

// Function to display test results
async function runTests() {
    console.log('Starting tests...');
  
    const results = [];

    results.push(await testSimpleSearch());
    // results.push(await testAdvancedSearch());
    // results.push(await testGetIngredientID());
    // results.push(await testGetTotalCalories());
    
  
    console.log('Tests completed. Results:', results[0]);
    
    db.connection.end(() => {
        console.log('Database connection closed.');
    });
  }

// Run all tests
runTests();
