const db = require("../db");
const bcrypt = require('bcrypt');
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
        userID: 'user_id', // input: userID, output: user_id
        username: 'username',
        password: 'password',
        email: 'email',
        first_name: 'first_name',
        last_name: 'last_name'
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

    static #hashPassword(password){
        return bcrypt.hashSync(password, 10);
    }
    static verifyPassword(enteredPassword, storedHash) {// Compares the password with the hash
        return bcrypt.compareSync(enteredPassword, storedHash); 
    }

    static create(data){
        // const tableName = 'RegisteredUser';
        const userData = this.#mapToDatabaseFields(data);
        userData.password = this.#hashPassword(userData.password) // Hashing a password
        db.insertRecord(tableName, userData, (error, result) => {
            if (error) {
                console.error('Error creating user:', error);
                return false;
            }
            return true;
        });
    }

    static edit(data){
        const userData = this.#mapToDatabaseFields(data);

        id = {user_id: userData.user_id};
        if (!id.user_id){
            throw new Error("id is empty");
        }
        delete userData.user_id;

        db.updateRecordByID(tableName, userData, id, (error, result) => {
            if (error) {
                console.error('Error updating user:', error);
                return false;
            }
            return true;
        });
    }

}


module.exports = {User};