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
connection.connect(function(error) {
  if (error) {
    console.error('Database connection failed: ' + error.stack);
    return;
  }

  console.log('Connected to database.');
});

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

function insertIngredient(ingredient) { // insert tempt ingredient
  let query = `INSERT INTO Ingredient (name, calories) VALUES (?, -1)`;
  if(typeof ingredient !== 'string') throw new Error("invaild ingredient format");
  connection.query(query, ingredient, (error, result) => {
    if (error) {
      console.log("Insert ingredient failed! value: " + ingredient + " \n");
      return -1;
    }
    return result.insertId; // return ingredient id
  });
}

function insertContain(listOfData, callback) {
  const tableName = 'Contain';
  failedInsert = [];
  let completed = 0;
  
  listOfData.forEach(data => {
    insertRecord(tableName, data, (error, result) => {
      completed++;
      if (error) {
        failedInsert.push(data);
      }

      // Check if all insertions are completed
      if (completed === listOfData.length) {
        callback(null, failedInsert);
      }
    });
  });
  
}

function deleteRecordByID(tableName, fieldName, id, callback) {
  let query = `DELETE FROM ${tableName} WHERE ${fieldName} = ?`;
  
  connection.query(query, id, (error, result) => {
    if (error) {
      return callback(error, null);
    }
    callback(null, result.affectedRows); // return number of rows affected
  });
}

// only update one row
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

  // Add the id value to the values array
  values.push(idValue);

  let query = `UPDATE ${tableName} SET ${fields.join(', ')} WHERE ${condition}`;

  connection.query(query, values, (error, result) => {
    callback(error, result);
  });
}



module.exports = {connection, insertRecord, deleteRecordByID, updateRecordByID};

// connection.end();