const { Bookmarks } = require("../modules/Bookmarks");
const db = require("../db");

async function testBookmarks(){
    console.log("Running Bookmark tests");
    const user = 1;
    const recipe = 3;

    return new Promise((resolve) => {

        Bookmarks.addBookmark(user, recipe, (error, result) => {

            if(error) {

                console.log("Error in testBookmarks: ", error);
                resolve({test: "TestBookmarks", success: false, error});

            } else {

                console.log("Bookmark recipe successful with id: ", result);
                resolve({test: "testBookmarks", success: true, bookmark_id: result});

            }

        });

    });

}

async function testGetBookmarkedRecipe(){
    console.log("Running getBookmark tests");
    const user = 3;

    return new Promise((resolve) => {

        Bookmarks.getBookmarkRecipe(user, (error, result) => {

            if(error) {

                console.log("Error in testGetBookmarkedRecipe: ", error);
                resolve({test: "testGetBookmarkedRecipe", success: false, error});

            } else {

                console.log("Retrieved bookmarked recipe: ", result);
                resolve({test: "testGetBookmarkedRecipe", success: true, recipe_name: result});

            }

        });

    });
}

async function testDeleteBookmark(){
    console.log("Running deleteBookmark test");
    const bookmark_id = 10;

    return new Promise((resolve) => {

        Bookmarks.deleteBookmark(bookmark_id, (error, result) => {

            if(error) {

                console.log("Error in testDeleteBookmark: ", error);
                resolve({test: "testDeleteBookmark", success: false, error});

            } else {

                console.log("Deleted bookmark: ", result);
                resolve({test: "testDeleteBookmark", success: true, bookmark_id: result});

            }

        });

    });
}

async function runTests() {

    const results = [];

    results.push(await testBookmarks());
    // results.push(await testGetBookmarkedRecipe());
    // results.push(await testDeleteBookmark());


    console.log("Results: ", results);

    db.connection.end(() => {

        console.log("DB connection closed");
    });
}

runTests();