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
  port      : "3306"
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

  for (let keyValues of Object.entries(data)) {
    console.log(keyValues)
    fields.push(keyValues[0]); 
    values.push(keyValues[1]);            
    placeholders.push('?');
  }
  
  let query = `INSERT INTO ${tableName} (${fields.join(', ')}) VALUES (${placeholders.join(', ')})`;
  console.log(query)
  return callback(null, 1);
  // connection.query(query, values, (error, result) => {
  //   if (error) {
  //     return callback(error, null);
  //   }
  //   callback(null, result.insertId);  // return the object's ID
  // });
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

function updateRecordByID(tableName, fields, values, condition, callback){
  let fieldEqualVar = new Array;
  fields.forEach(field => {
    fieldEqualVar.push(`${field} = ?`);
  });
  let setFields = fieldEqualVar.join(', ');
  let query = `UPDATE ${tableName} SET ${setFields} WHERE ${condition}`;

  connection.query(query, values, (error, result) => {
    callback(error, result);
  });

}

module.exports = {connection, insertRecord, deleteRecordByID, updateRecordByID};

/*
// ado connection
const adoConnectionString = `Provider=MSDASQL;Driver={MySQL ODBC 8.0 Driver};
                            Server=${process.env.RDS_HOSTNAME};
                            Database=${process.env.RDS_DATABASE};
                            User=${process.env.RDS_USERNAME};
                            Password=${process.env.RDS_PASSWORD};
                            Option=3;`;
const adoConnection = ado.open(adoConnectionString);

adoConnection
  .query('SELECT * FROM user')
  .then(data => {
    console.log('ado query results:', data); 
  })
  .catch(error => {
    console.error('Error executing ado query:', error);  
  });
*/
// connection.end();