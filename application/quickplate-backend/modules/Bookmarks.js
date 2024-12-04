const db = require('../db');
const tableName = "Bookmarks";


class Bookmarks{

    static addBookmark(user_id, recipe_id, callback){
        const data = {bookmark: user_id, recipe_id};

        db.insertRecord(tableName, data, (error, result) => {
            if(error){
                return callback(error, null);
            }
            callback(null, {message: "Bookmark Added", bookmark_id: result});
        });
    }

    static getBookmarkRecipe(user_id, callback){

        let query = 'SELECT r.recipe_name FROM bookmarks i JOIN Recipe r ON i.recipe_id = r.recipe_id WHERE i.user_id IN (?) ORDER BY i.bookmark_id ASC';
        db.query(query, user_id, (err, res) => {
            if (err) {
                return callback(new Error("Can't get the recipe id.\n"));
            }
            
            callback(null, res);
    
        });
    }

    static deleteBookmark(bookmark_id, callback){
        db.deleteRecordByID(tableName, "bookmark_id", bookmark_id, (err, res) => {
            if(err){
                return callback(error, null);
            }
            callback(null, {message: "Bookmark deleted", affectedRows: result});
        
        });
    }
}


module.exports = {Bookmarks}