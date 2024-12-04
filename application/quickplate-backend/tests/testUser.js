const {User} = require('../modules/User'); 
const db = require('../db');

// test creating a user
function testCreate() {
    data = {
        username: 'test@user2', 
        password: '123456789', 
        email:'test@user2',
        first_name: 'firstNameTest',
        last_name: 'lastNameTest'
    };
    
    return User.create(data);
}

function testVerifyPassword() {
    return User.verifyPassword('test@user', '123456789');
}

function testEdit() {
    const idKey = "user_id";
    data = {
        user_id: 3,
        first_name: 'firstNameTest123',
        last_name: 'lastNameTestEidt'
    }
    // if (data.hasOwnProperty(idKey) && data.user_id) {
    //     const value = data[idKey];
    //     const id = {user_id: data.user_id};
    //     delete data[idKey];
    // } else {
    //     return false;
    // }

    return User.edit(data);
}


// Function to display test results
async function runTests() {
    console.log('Starting tests...');
  
    const results = [];

    results.push(await testCreate());
    // results.push(await testVerifyPassword());
    // results.push(await testEdit());
    
  
    console.log('Tests completed. Results:', results);
    
    db.connection.end(() => {
        console.log('Database connection closed.');
    });
  }

// Run all tests
runTests();