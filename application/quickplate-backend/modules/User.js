const db = require("../db");
const search = require('./Search');
const bcrypt = require('bcrypt');
const tableName = 'RegisteredUser';

class User {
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
        firstName: 'first_name',
        lastName: 'last_name'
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

    static #hashPassword(password) {
        return bcrypt.hashSync(password, 10);
    }

    static getProfile(userId) {
        const profilesTable = 'Profiles';
        return new Promise((resolve, reject) => {
            db.getRecordByID(profilesTable, { user_id: userId }, (err, res) => {
                if(err) {
                    console.error("Error fetching profile", err);
                    reject(Error("Error fetching Profile"));
                } else if (!res || res.length === 0) {
                    reject(Error("Profile not found"));
                }
                else{
                    resolve(res[0]);
                }
            });
        });
    }

    static getUserInfo(email) {
        return new Promise((resolve, reject) => {
            search.getDataBySpecifyColumn(tableName, 'email', email, (err, res) => {
                if (err || res.length === 0) {
                    console.error('Error fetching user info', err);
                    return reject(new Error("User not found"));
                } else {
                    console.log("User Data: ", res[0]);
                    const user = res[0];
                    const userInfo = {
                        // userID: user.user_id,
                        firstName: user.first_name,
                        lastName: user.last_name,
                        // email: user.email,
                    };
                    resolve(userInfo);
                }
            });
        });
    }

    /**
     *
     * @param {*} username e.g ('test@mail.com')
     * @param {*} password e.g ('1234546')
     * @returns
     */
    static async verifyPassword(username, password) {// Compares the password with the hash
        return await new Promise((resolve) => {
            search.getDataBySpecifyColumn(tableName, 'username', username, (err, res) => {
                if (err || res.length === 0) {
                    console.error('Error fetching user or user not found', err);
                    return resolve(false);
                }
                const isMatch = bcrypt.compareSync(password, res[0].password);
                console.log(`Password match: ${isMatch}`);
                resolve(isMatch);
            });
        });
    }

    static getUserInfo(email) {
        return new Promise((resolve, reject) => {
            search.getDataBySpecifyColumn(tableName, 'email', email, (err, res) => {
                if (err || res.length === 0) {
                    console.error('Error fetching user info', err);
                    return reject(new Error("User not found"));
                } else {
                    console.log("User Data: ", res[0]);
                    const user = res[0];
                    const userInfo = {
                        firstName: user.first_name,
                        lastName: user.last_name,
                    };
                    resolve(userInfo);
                }
            });
        });
    }

    /**
     * 
     * @param {String} username "test@test.com"
     * @returns 
     */
    static async verifyUniqueUsername(username) {
        return await new Promise((resolve) => {
            search.getDataBySpecifyColumn(tableName, 'username', username, (err, res) => {
                if(err) {resolve(new Error(err));}

                if(res.length > 0) {
                    resolve(false); // username exist
                }
                resolve(true); // username is unique
            });
        });
    }

    /**
     * 
     * @param {*} data  e.g {}
     */
    static async create(data){
        const profilesTable = 'Profiles';
        // const tableName = 'RegisteredUser';
        let userData = this.#mapToDatabaseFields(data);
        userData.password = this.#hashPassword(userData.password) // Hashing a password
        

        const userID = await new Promise( (resolve, reject) => {
            db.insertRecord(tableName, userData, (error, result) => {
                if (error) {
                    console.error('Error creating user:', error);
                    reject("Failed to create a user!");
                }

                resolve(result); //return a user id
            });
        })
        const profilesData = {user_id: userID}

        const profilesID = await new Promise( (resolve, reject) => {

            db.insertRecord(profilesTable, profilesData, (err, res) => {
                if (err) {
                    console.error('Error creating profile:', error);
                    reject("Failed to create profile!");
                }
                resolve(res);//return a profile id
            });
        })
        return {userID:userID, profileID: profilesID};
    }

    /**
     * 
     * @param {*} data { bio: "edit bio"}
     * @param {*} id {user_id: 1}
     * @returns 
     */
    static async edit(data){
        const userData = this.#mapToDatabaseFields(data);
        if (!id){
            throw new Error("id is empty");
        }

        let id = {user_id: userData.user_id};
        delete userData.user_id;

        return await new Promise( (resolve, reject) => {
            db.updateRecordByID(tableName, userData, id, (error, result) => {
                if (error) {
                    console.error('Error updating user:', error);
                    reject(error);
                }
                resolve(result);
            });
        });
    }

    /**
     * 
     * @param {*} data { user_id: 1, bio: "edit bio"}
     * @returns database result output
     */
    static async editProfiles(data){
        const profilesTable = 'Profiles';
        // const userData = this.#mapToDatabaseFields(data);
        if (!userData.user_id){
            throw new Error("id is empty");
        }

        let id = {user_id: userData.user_id};
        delete userData.user_id;

        return await new Promise( (resolve, reject) => {
            db.updateRecordByID(profilesTable, userData, id, (error, result) => {
                if (error) {
                    console.error('Error updating profiles:', error);
                    reject(error);
                }
                resolve(result);
            });
        });
    }

    static getProfile(userId) {
        const profilesTable = 'Profiles';
        return new Promise((resolve, reject) => {
            db.getRecordByID(profilesTable, { user_id: userId }, (err, res) => {
                if(err) {
                    console.error("Error fetching profile", err);
                    reject(Error("Error fetching Profile"));
                } else if (!res || res.length === 0) {
                    reject(Error("Profile not found"));
                }
                else{
                    resolve(res[0]);
                }
            });
        });
    }

}




module.exports = {User};