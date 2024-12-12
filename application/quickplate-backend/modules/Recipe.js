const db = require("../db")
const search = require('./Search')
const tableName = 'Recipe';

const fields = ['author', 'instructions', 'calories', 'difficulty_rating', 'recipe_name'];

class Recipe{
    // constructor(recipe_id, author, instructions, calories, difficulty_rating, recipe_name){
    //     this.recipe_id = recipe_id;
    //     this.author = author;
    //     this.instructions = instructions;
    //     this.calories = calories;
    //     this.difficulty_rating = difficulty_rating;
    //     this.recipe_name = recipe_name;
    // }

    // static create(data){
    //     let sql = "INSERT INTO Recipe (author, instructions, calories, difficulty_rating, recipe_name) VALUES (?, ?, ?, ?, ?)";
    
        
    // }
    static #fieldMap = {
        recipeID: 'recipe_id', // input: userID, output: user_id
        author: 'author',
        instructions: 'instructions',
        calories: 'calories',
        difficulty_rating: 'difficulty_rating',
        recipe_name: 'recipe_name'
    };

    static #mapToDatabaseFields(data) {
        let mapping = {};
        for (let [key, value] of Object.entries(data)) {
            // Map the key to the database field name or keep the original key
            const dbKey = this.#fieldMap[key] || key;
            mapping[dbKey] = value;
        }
        return mapping;
    }

    static async getRecipe(recipeID) {
        const recipeINFO = await new Promise((resolve) => {
            search.getDataBySpecifyColumn(tableName, 'recipe_id', recipeID, (err, res) => {
                if(err) {resolve(err);}
                resolve(res);
            });
        });

        const ingredientINFO = await new Promise((resolve) => {
            search.getAllIngredientInRecipe(recipeID, (err, res) => {
                if(err) {resolve(err);}
                resolve(res);
            });
        });

        return {recipe: recipeINFO, ingredient: ingredientINFO};
    }

    /**
     * 
     * @param {int} recipeID 101
     * @returns total calories of the recipe
     */
    static async getRecipeCalories(recipeID) {
        return await new Promise((resolve, reject) => {
            search.getTotalCalories(recipeID, (err, res)=> {

            })
            db.insertRecord(tableName, recipeINFO, (error, result) => {
                if (error) {
                    reject( new Error("Insert Recipe table failed! \n"));
                }
                resolve(result);
            });
        });
    }

    /*
    @Parameters: data = [recipeINFO:[info for recipe table, example in #fieldMap], 
                       ingredientINFO: [ ['egg', 20, 'kg' ], ['suger', 10, 'g'] ] ]
    @return: boolean value or throw error
    */
    static async create(data){
        // const tableName = 'RegisteredUser';
        let recipeINFO = this.#mapToDatabaseFields(data.recipeINFO);
        let ingredientINFO = data.ingredientINFO;
        let recipeID = -1;
        let ListOfIngredientINFO = [];
        
        try{
            // reform ingredient info struct for insert contain table and get total calories
            const totalCaloriesAndContainTableVar = await new Promise((resolve, reject) => {
                search.getIngredientIDAndTotalCalories(ingredientINFO, (error, result) => {
                    if (error) {
                        reject(new Error("Get ingredient id failed!"));
                    }
                    resolve(result);
                });
            })

            recipeINFO.calories = totalCaloriesAndContainTableVar.totalCalories;
            ListOfIngredientINFO = totalCaloriesAndContainTableVar.containTableVar;

            // insert record to recipe table
            recipeID = await new Promise((resolve, reject) => {
                db.insertRecord(tableName, recipeINFO, (error, result) => {
                    if (error) {
                        reject( new Error("Insert Recipe table failed! \n"));
                    }
                    resolve(result);
                });
            });
            

            if(recipeID<0) throw new Error("Failed to get the recipe id, unknow error.\n");
        
            // insert record to contain table
            ListOfIngredientINFO = ListOfIngredientINFO.map( row => {
                row[0]= recipeID;
                return row;
            });

            await new Promise((resolve, reject) => {
                db.insertContain(ListOfIngredientINFO, (error, result) => {
                    if (error) {
                        reject(new Error("Insert Contain table failed! \n"));
                    }
                    resolve(result);
                });
            });

            return true;

        } catch (error){
            console.error(error);
            throw new Error('failed to create cecipe');
        }
    }

    /**
     * 
     * @param {*} data { bio: "edit bio"}
     * @param {*} id {recipe_id: 1}
     * @returns 
     */
    static async updateRecipe(id, data) {
        return await new Promise( (resolve, reject) => {
            db.updateRecordByID(tableName, data, id, (error, result) => {
                if (error) {
                    console.error('Error updating recipe:', error);
                    reject(error);
                }
                resolve(result);
            });
        });
    }

    /**
     * 
     * @param {*} data [ 
     * {contains_id:1, name:'egg', amount: 20, units: 'kg' }, 
     * {contains_id:2, name:'suger', amount: 10, units: 'g'} 
     * ]
     * = [contain_id, ingredient name, amount, unit]
     */
    static async updateIngredient(ingredients) {
        try {
            for (let ingredient of ingredients) {
                // extract contain id
                const containID = {contains_id: ingredient.contains_id};
                delete ingredient.contains_id;

                // get ingredient id by name
                const ingredientID = await new Promise((resolve, reject) => {
                    search.getIngredientID(ingredient.name, (err, res) => {
                        if (err) {
                            console.error(error);
                            reject(error);
                        }
                        resolve(res);
                    })
                });

                // change ingredient name to id;
                ingredient.ingredients_id = ingredientID;
                delete ingredient.name;

                // update contains table
                await new Promise( (resolve, reject) => {
                    db.updateRecordByID('contains', ingredient, containID, (error, result) => {
                        if (error) {
                            console.error('Error updating cantains table:', error);
                            reject(error);
                        }
                        resolve(result);
                    });
                });
            }

            return true;
        } catch (error) {
            throw new Error('failed to update ingredient');
        }
    }

    /**
     * 
     * @param {int} recipeID e.g: 101
     * @param {*} data [ ['egg', 20, 'kg' ], ['suger', 10, 'g'] ] ]
     */
    static async addIngredient(recipeID, data) {
        const totalCaloriesAndContainTableVar = await new Promise((resolve, reject) => {
            search.getIngredientIDAndTotalCalories(data, (error, result) => {
                if (error) {
                    reject(new Error("Get ingredient id failed!"));
                }
                resolve(result);
            });
        })
        ListOfIngredientINFO = totalCaloriesAndContainTableVar.containTableVar;

        ListOfIngredientINFO = ListOfIngredientINFO.map( row => {
            row[0]= recipeID;
            return row;
        });

        return await new Promise((resolve, reject) => {
            db.insertContain(ListOfIngredientINFO, (error, result) => {
                if (error) {
                    reject(new Error("Insert Contain table failed! \n"));
                }
                resolve(result);
            });
        });
    }

    /**
     * 
     * @param {[int]} containIDList e.g: [18,1,2,3,4]
     * @returns number of rows delete
     */
    static async removeIngredient(containIDList) {
        return await new Promise((resolve, reject) => {
            db.deleteRecordByListOfID('contains','contains_id', containIDList, (error, result) => {
                if (error) {
                    reject(new Error(error));
                }
                resolve(result);
            });
        });
    }


    /**
     * 
     * @param {int} recipeID 101
     * @param {*} updateRecipeData [info for recipe table, example in #fieldMap, col: info]
     * @param {*} updateIngredientData [ 
     * {contains_id:1, name:'egg', amount: 20, units: 'kg' }, 
     * {contains_id:2, name:'suger', amount: 10, units: 'g'} 
     * ]
     * @param {*} addIngredientData [ ['egg', 20, 'kg' ], ['suger', 10, 'g'] ] ]
     * @param {*} removeIngredientData [18,1,2,3,4]
     */
    static async edit(recipeID ,updateRecipeData, updateIngredientData, addIngredientData, removeIngredientData){
        if(!recipeID) {throw new Error('missing recipe id')};

        if(updateIngredientData) {
            await this.updateIngredient(updateIngredientData);
        }

        if(addIngredientData) {
            await this.addIngredient(recipeID, addIngredientData);
        }

        if(removeIngredientData) {
            await this.removeIngredient(removeIngredientData);
        }

        try {
            if(updateRecipeData) { // data is not null
                updateRecipeData.calories = this.getRecipeCalories(recipeID);
            } else {
                updateRecipeData = {calories: this.getRecipeCalories(recipeID)};
            }
        } catch (error) {
            throw new Error('Failed to calculate recipe calories:' + error);
        }
        
        return await this.updateRecipe({recipe_id: recipeID}, updateRecipeData);
        
    }

    /**
     * 
     * @param {int} recipeID e.g: 18
     * @returns number of rows delete
     */
    static async delete(recipeID){
        return await new Promise((resolve, reject) => {
            db.deleteRecordByID(tableName,'recipe_id', recipeID, (error, result) => {
                if (error) {
                    reject(new Error(`delete recipe ${recipeID} failed! \n`));
                }
                resolve(result);
            });
        });
    }
    

}

module.exports = {Recipe};