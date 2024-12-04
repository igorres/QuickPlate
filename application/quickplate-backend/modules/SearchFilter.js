const db = require("../db")
const tableName = "SearchFilters";


class SearchFilter{

    static searchTags(filter_name, callback){
        let query = 'SELECT r.recipe_id, r.recipe_name FROM searchFilter sf JOIN Recipe r ON i.recipe_id = r.recipe_id WHERE i.filter_name LIKE ?';

        const filter = `%${filter_name}%`;

        db.query(query, filter, (err, res) => {
            if (err) {
                return callback(new Error("Can't get the recipe.\n"));
            }
            
            callback(null, res);
    
        });
    }

    static insertFilter(filter_name, callback){
        const data = {filters: filter_name};

        db.insertRecord(tableName, data, (error, result) => {
            if(error){
                return callback(error, null);
            }
            callback(null, {message: "Filter Added", bookmark_id: result});
        });
    }


}



module.exports = {SearchFilter};