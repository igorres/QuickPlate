const db = require('./db'); 
const {Recipe} = require('./modules/Recipe');


const username = 'testuser';
const password = 'testpassword';
const email = 'test@example.com';
const firstName = 'Ray';
const lastName = 'L';
const data = {
    username: username, 
    password: password, 
    email: email,
    firstName: firstName,
    lastName:lastName
}
const info={
    exclude: ['peanut', 'dairy'],
    include: ['chicken', 'Sugar'],
    difficulty: 'med'
}

Recipe.search(info, 
    (err, result) => {
        if (err) {
            console.error('failed:', err);
            return;
        }
        console.log('successful:', result);
    }
)

// db.updateRecordByID(
//     'RegisteredUser',
//     ['username', 'password', 'first_name', 'last_name'],
//     ['pw','e','f','l'],
//     ['user_id = 0'],
//     (err, result) => {
//         if (err) {
//             console.error('Update failed:', err);
//             return;
//         }
//         console.log('Update successful:', result);
//     }
// )
// db.insertRecord(
//     'RegisteredUser',                          // Table name
//     data,                            // Placeholders
//     (err, result) => {
//         if (err) {
//             console.error('Insert failed:', err);
//             return;
//         }
//         console.log(err)
//         console.log(result)
//         console.log('Insert successful, inserted ID:', result);
//     }
// );
// db.insertRecord(
//     'RegisteredUser',                          // Table name
//     'username, password, email, first_name, last_name',  // Fields
//     '?, ?, ?, ?, ?',                            // Placeholders
//     [username, password, email, firstName, lastName],    // Values
//     (err, result) => {
//         if (err) {
//             console.error('Insert failed:', err);
//             return;
//         }
//         console.log(err)
//         console.log(result)
//         console.log('Insert successful, inserted ID:', result);
//     }
// );
// db.deleteRecordByID('RegisteredUser', 'user_id', 0, (err, affectedRows) => {
//     if (err) {
//       console.error('Delete failed:', err);
//       return;
//     }
  
//     console.log(`Delete successful, rows affected: ${affectedRows}`);
  
//   });

db.connection.end();
console.log('Test completed.');