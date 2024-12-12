const db = require("../db");
const tableName = "Bookmarks";


class Bookmarks{

    static addBookmark(user, recipe, callback){
        const data = {user, recipe};

        db.insertRecord(tableName, data, (error, result) => {
            if(error){
                return callback(error, null);
            }
            callback(null, {message: "Bookmark Added", bookmark_id: result});
        });
    }

    static getBookmarkRecipe(user, callback){

        const query = `SELECT r.recipe_name FROM ${tableName} i JOIN Recipe r ON i.recipe = r.recipe_id WHERE i.user = (?) ORDER BY i.bookmark_id ASC`;
        db.connection.query(query, user, (err, res) => {
            if (err) {
                console.error('SQL Error:', err); // Log error
                return callback(new Error("Can't get the recipe.\n"));
            }
            
            callback(null, {message: "Recipe retrieved: ", recipe_name: res});
    
        });
    }

    static deleteBookmark(bookmark_id, callback){
        db.deleteRecordByID(tableName, "bookmark_id", bookmark_id, (err, res) => {
            if(err){
                return callback(error, null);
            }
            callback(null, {message: "Bookmark deleted", affectedRows: res});
        
        });
    }
}


module.exports = {Bookmarks}