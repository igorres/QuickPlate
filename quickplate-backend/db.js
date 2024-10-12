import mysql from 'mysql';
import ado from 'node-adodb';
//var mysql = require('mysql');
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
connection.connect(function(err) {
  if (err) {
    console.error('Database connection failed: ' + err.stack);
    return;
  }

  console.log('Connected to database.');
});

Connection.query('SELECT * FROM user', (error, results) => {
  if (error) {
    console.error('Error executing MySQL query:', error);
  } else {
    console.log('mysql query results:', results);
  }
});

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
connection.end();