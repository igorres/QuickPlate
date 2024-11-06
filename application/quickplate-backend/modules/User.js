const db = require("../db")
const tableName = 'RegisteredUser';

class User{
    // constructor(user_id, username, password, email, first_name, last_name){
    //     this.user_id = user_id;
    //     this.username = username;
    //     this.password = password;
    //     this.email = email;
    //     this.first_name = first_name;
    //     this.last_name = last_name;
    // }
    static #fieldMap = {
        username: 'username',
        password: 'password',
        email: 'email',
        first_name: 'first_name',
        last_name: 'last_name'
    };

    static #mapToDatabaseFields(data) {
        let mapping = {};
        for (let key in data) {   
            let dbKey = this.#fieldMap[key] || key;
            mapping[dbKey] = data[key];
        }
        return mapping;
    }

    static create(data){
        // const tableName = 'RegisteredUser';
        const userData = this.#mapToDatabaseFields(data);

        db.insertRecord(tableName, userData, (error, result) => {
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