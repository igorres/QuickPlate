const {Recipe} = require('../modules/Recipe'); // Adjust to your db module path
const db = require('../db');

// Test 3: getIngredientID
function testCreate() {
    const ingredientArray = [
        ['Sugar', 100, 'g'],
        ['Flour', 200, 'g']
        // ['UnknownIngredient', 50, 'grams']
    ];
    
    data = {recipeINFO: {author: 'author', instructions: 'instructions', difficulty_rating: 'easy',recipe_name: 'recipe_name'}, 
            ingredientINFO: [ ['egg', 20, 'kg' ], ['sugar', 10, 'g'] ]};
    
    return Recipe.create(data);
}

// Function to display test results
async function runTests() {
    console.log('Starting tests...');
  
    const results = [];

    // results.push(await testSimpleSearch());
    // results.push(await testAdvancedSearch());
    results.push(await testCreate());
    
  
    console.log('Tests completed. Results:', results);
    
    db.connection.end(() => {
        console.log('Database connection closed.');
    });
  }

// Run all tests
runTests();