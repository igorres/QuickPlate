const { SearchFilter } = require("../modules/SearchFilter");
const db = require("../db");

async function testSearchFilter(){
    console.log("Running SearchFilter tests");
    const filter_name = "Main Course";

    return new Promise((resolve) => {

        SearchFilter.searchTags(filter_name, (error, result) => {

            if(error) {

                console.log("Error in testSearchFilter: ", error);
                resolve({test: "TestSearchFilter", success: false, error});

            } else {

                console.log("Search recipe successful with id: ", result);
                resolve({test: "testSearchFilter", success: true, searchfilters_id: result});

            }

        });

    });

}

async function testInsertFilter(){
    console.log("Running InsertFilter test");
    const filter_name = 'Comfort Food';
    const recipe = 8;

    return new Promise((resolve) => {

        SearchFilter.insertFilter(filter_name, recipe,  (error, result) => {

            if(error) {

                console.log("Error in testSearchFilter: ", error);
                resolve({test: "TestSearchFilter", success: false, error});

            } else {

                console.log("Search recipe successful with id: ", result);
                resolve({test: "testSearchFilter", success: true, searchfilters_id: result});

            }

        });

    });
}

async function runTests() {

    const results = [];

    // results.push(await testSearchFilter());
    // results.push(await testInsertFilter());


    console.log("Results: ", results);

    db.connection.end(() => {

        console.log("DB connection closed");
    });
}

runTests();