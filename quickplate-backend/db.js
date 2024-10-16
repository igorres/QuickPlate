// import mysql from 'mysql';
//import ado from 'node-adodb';
const mysql = require('mysql');
/*
// TODO: save the below sercet var to the .env file
var db = mysql.createConnection({
  host     : process.env.RDS_HOSTNAME,  //database-1.cbikui6qqjq6.us-east-2.rds.amazonaws.com
  user     : process.env.RDS_USERNAME,  //team06
  password : process.env.RDS_PASSWORD,  //team06*csc648
  port     : process.env.RDS_PORT       //3306
});
*/
///*
var db = mysql.createConnection({
  host      : "database-1.cbikui6qqjq6.us-east-2.rds.amazonaws.com",
  user      : "team06",
  password  : "team06*csc648",
  database  : "QuickPlateDB" ,
  port      : "3306"
});
//*/
db.connect(function(err) {
  if (err) {
    console.error('Database connection failed: ' + err.stack);
    return;
  }

  console.log('Connected to database.');
});

// simple search
const searchRecipes = (query) =>{
  return new Promise((res, err) => {
    const sql = 'SELECT * FROM Recipe WHERE name LIKE ?'
    const searchQuery = `%${query}%`
    
    db.query(sql, [searchQuery], (error, results) => {
        if (error) {
            return err(error)
        }
        res(results)
    })
})
}

module.exports = db
module.exports = searchRecipes
/*
db.query('SELECT * FROM user', (error, results) => {
  if (error) {
    console.error('Error executing MySQL query:', error);
  } else {
    console.log('mysql query results:', results);
  }
});
*/
/*
// ado db
const adodbString = `Provider=MSDASQL;Driver={MySQL ODBC 8.0 Driver};
                            Server=${process.env.RDS_HOSTNAME};
                            Database=${process.env.RDS_DATABASE};
                            User=${process.env.RDS_USERNAME};
                            Password=${process.env.RDS_PASSWORD};
                            Option=3;`;
const adodb = ado.open(adodbString);

adodb
  .query('SELECT * FROM user')
  .then(data => {
    console.log('ado query results:', data); 
  })
  .catch(error => {
    console.error('Error executing ado query:', error);  
  });
*/
//module.exports = {searchRecipes};

//db.end();