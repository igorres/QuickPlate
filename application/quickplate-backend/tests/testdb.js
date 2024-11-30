const db = require('../db');

async function testInsertRecord() {
  const tableName = 'RegisteredUser';
  const data = {username:'a', password: "test", first_name:'f', last_name: 'l', email: 'e'};

  return new Promise((resolve) => {
    db.insertRecord(tableName, data, (error, result) => {
      if (error) {
        console.error('insertRecord failed:', error.message);
        resolve(false);
      } else {
        console.log('insertRecord succeeded, inserted ID:', result);
        resolve(true);
      }
    });
  });
}

async function testInsertIngredient() {
  const ingredient = 'Salt';

  try {
    let result = await db.insertIngredient(ingredient);
    console.log('insertIngredient succeeded, inserted ID:', result);
    return true;
  } catch (error) {
    console.error('insertIngredient failed:', error.message);
    return false;
  }
}

async function testInsertContain() {
  const listOfData = [
    [1,1,100,'g'],
    [1,2,200,'g']
  ];

  return new Promise((resolve) => {
    db.insertContain(listOfData, (error, result) => {
      if (error) {
        console.error('insertContain failed:', error.message);
        resolve(false);
      } else {
        console.log('insertContain succeeded, result:', result);
        resolve(true);
      }
    });
  });
}

async function testDeleteRecordByID() {
  const tableName = 'RegisteredUser';
  const fieldName = 'user_id';
  const id = 0; // Assuming the ID exists in the table

  return new Promise((resolve) => {
    db.deleteRecordByID(tableName, fieldName, id, (error, result) => {
      if (error) {
        console.error('deleteRecordByID failed:', error.message);
        resolve(false);
      } else {
        console.log('deleteRecordByID succeeded, affected rows:', result);
        resolve(true);
      }
    });
  });
}

async function testUpdateRecordByID() {
  const tableName = 'ingredients';
  const data = { calories: 200 };
  const id = { ingredients_id: 1 }; // Assuming the ID exists in the table

  return new Promise((resolve) => {
    db.updateRecordByID(tableName, data, id, (error, result) => {
      if (error) {
        console.error('updateRecordByID failed:', error.message);
        resolve(false);
      } else {
        console.log('updateRecordByID succeeded, result:', result);
        resolve(true);
      }
    });
  });
}

async function runTests() {
  console.log('Starting tests...');

  const results = [];
//   results.push(await testInsertRecord());
//   results.push(await testInsertIngredient());
//   results.push(await testInsertContain());
//   results.push(await testDeleteRecordByID());
//   results.push(await testUpdateRecordByID());

  console.log('Tests completed. Results:', results);

  db.connection.end(() => {
    console.log('Database connection closed.');
  });
}

runTests();
