// import mysql from 'mysql';
// import ado from 'node-adodb';
const mysql = require('mysql2');
/*
// TODO: save the below sercet var to the .env file
var connection = mysql.createConnection({
  host     : process.env.RDS_HOSTNAME,  //database-1.cbikui6qqjq6.us-east-2.rds.amazonaws.com
  user     : process.env.RDS_USERNAME,  //team06
  password : process.env.RDS_PASSWORD,  //team06*csc648
  port     : process.env.RDS_PORT       //3306
});
*/
///*
var connection = mysql.createConnection({
  host      : "database-1.cbikui6qqjq6.us-east-2.rds.amazonaws.com",
  user      : "team06",
  password  : "team06*csc648",
  database  : "QuickPlateDB" ,
  port      : "3306",
  // waitForConnections: true,
  // connectionLimit: 50 // mysql instance limit is around 100
});
//*/
// connection.connect(function(error) {
//   if (error) {
//     console.error('Database connection failed: ' + error.stack);
//     return;
//   }

//   console.log('Connected to database.');
// });
/**
 * 
 * @param {*} tableName table name e.g ('user')
 * @param {*} data e.g {col1: info, col2: info, col3: info}
 * @param {*} callback (error, result)
 */
function insertRecord(tableName, data, callback) {
  let fields = [];
  let values = [];
  let placeholders = [];

  for (let [key, value] of Object.entries(data)) {
    fields.push(key); 
    values.push(value);            
    placeholders.push('?');
  }
  
  let query = `INSERT INTO ${tableName} (${fields.join(', ')}) VALUES (${placeholders.join(', ')})`;
  
  connection.query(query, values, (error, result) => {
    if (error) {
      return callback(error, null);
    }
    callback(null, result.insertId);  // return the object's ID
  });
}

/**
 * 
 * @param {*} ingredient name of the ingredient e.g ('egg')
 * @returns ingredient id
 */
function insertIngredient(ingredient) { // insert tempt ingredient
  return new Promise((resolve, reject) => {
    let query = `INSERT INTO ingredients (name, calories) VALUES (?, -1)`;
    if(typeof ingredient !== 'string') return reject(new Error("invaild ingredient format"));
    connection.query(query, ingredient, (error, result) => {
      if (error) {
        console.log("Insert ingredient failed! value: " + ingredient + " \n");
        return reject(-1);
      }
        resolve(result.insertId); // return ingredient id
    });
  });
}

/**
 * 
 * @param {*} listOfData 
 * e.g [ [1,1,1,'g'],[1,2,2,'g'] ] 
 * value meaning [ {recipe_id: 1, ingredient_id: 1, amount: 1, units: g}, {recipe_id: 1, ingredient_id: 2, amount: 2, units: g}]
 * 
 * @param {*} callback [error, result]
 */
function insertContain(listOfData, callback) {
  const placeholders = listOfData.map(() => '(?,?,?,?)').join(', ');
  const query = `INSERT INTO contains (recipe_id, ingredients_id, amount, units) VALUES ${placeholders}`;
  const flattenedValues = listOfData.flat();
  
  connection.query(query, flattenedValues, (error, result) => {
    if (error) {
      console.log("Insert contain table failed! value: " + listOfData + " \n");
      callback(error, null);
    }
    callback(null, result);
  });
  
}

/**
 * 
 * @param {*} tableName table name
 * @param {*} fieldName table id field name e.g (user_id)
 * @param {*} id which id to delete e.g(1)
 * @param {*} callback (error, number of rows affected)
 */
function deleteRecordByID(tableName, fieldName, id, callback) {
  let query = `DELETE FROM ${tableName} WHERE ${fieldName} = ?`;
  
  connection.query(query, id, (error, result) => {
    if (error) {
      return callback(error, null);
    }
    callback(null, result.affectedRows); // return number of rows affected
  });
}

/**
 * 
 * @param {*} tableName table name
 * @param {*} IDfield table id field name e.g (user_id)
 * @param {*} IDsValue [1,2,3,4]
 * @param {*} callback number of rows affected
 */
function deleteRecordByListOfID(tableName, IDfield, IDsValue, callback) {
  let placeholders = IDsValue.map(() => '?').join(', ');
  let query = `DELETE FROM ${tableName} WHERE ${IDfield} = (${placeholders})`;

  connection.query(query, IDsValue, (error, result) => {
    if (error) {
      return callback(error, null);
    }
    callback(null, result.affectedRows); // return number of rows affected
  });
}

// only update one row
/**
 * 
 * @param {*} tableName table name
 * @param {*} data {col1: info, col2: info, col3: info}
 * @param {*} id {user_id: 1}
 * @param {*} callback (error, result)
 * @returns database result output
 */
function updateRecordByID(tableName, data, id, callback){
  if (!data || Object.keys(data).length === 0) {
    callback(null, 0); // No fields to update
    return;
  }
  if (!id || Object.keys(id).length !== 1) {//id is valid and has only one key-value pair
    callback(Error("invaild id for updateRecord"));
    return;
  }

  let fields = [];
  let values = [];
  
  for (let [key, value] of Object.entries(data)) {
    fields.push(`${key} = ?`); 
    values.push(value);
  }

  let idKey = Object.keys(id)[0];
  let idValue = Object.values(id)[0];
  let condition = `${idKey} = ?`;
  console.log('condition:   '+condition+'\n');

  // Add the id value to the values array
  values.push(idValue);

  let query = `UPDATE ${tableName} SET ${fields.join(', ')} WHERE ${condition}`;

  connection.query(query, values, (error, result) => {
    callback(error, result);
  });
}

function getRecordByID(tableName, id, callback) {
  if (!id || Object.keys(id).length !== 1){
    return callback(Error("Invalid ID"), null);
  }
  const [fieldName, idValue] = Object.entries(id)[0];
  const query = `SELECT * FROM ${tableName} WHERE ${fieldName} = ?`;
  connection.query(query, [idValue], (error, result) => {
    if(error) {
      return callback(error, null);
    }
    callback(null, result);
  });
}

module.exports = {
  connection, 
  insertRecord, 
  deleteRecordByID,
  deleteRecordByListOfID, 
  updateRecordByID, 
  insertContain, 
  insertIngredient,
  getRecordByID};

// connection.end();