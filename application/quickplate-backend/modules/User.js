const db = require("../db")
const tableName = 'RegisteredUser';

class User{
    constructor(user_id, username, password, email, first_name, last_name){
        this.user_id = user_id;
        this.username = username;
        this.password = password;
        this.email = email;
        this.first_name = first_name;
        this.last_name = last_name;
    }

    static create(username, password, email, first_name, last_name){
        const tableName = 'RegisteredUser';
        const fields = 'username, password, email, first_name, last_name';
        const placeholders = '?, ?, ?, ?, ?';
        let values = [username, password, email, first_name, last_name];

        db.insertRecord(tableName, fields, placeholders, values, (error, result) => {
            if (error) {
                return false;
            }
            return true;
        });
    }

    static edit(user, modifyFields, values){
        
    }

    static delete(user){

    }
}

module.exports = User;