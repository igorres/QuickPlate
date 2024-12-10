const db = require("../db");

/**
 * Search for recipes with optional filters and pagination.
 * @param {string} input - The search term for recipe names.
 * @param {object} filters - Optional filters (e.g., include, exclude, difficulty, rating).
 * @param {number} offset - The starting index for pagination (default: 1).
 * @param {function} callback - Callback function to handle the results or errors.
 */
function searchRecipes(input, filters = {}, offset = 1, callback) {
    const limit = 10; // Number of recipes per page
    const conditions = [];
    const values = [];

    // Base queries
    let query = `SELECT r.recipe_id, r.difficulty_rating, r.recipe_name FROM Recipe r`;
    let countQuery = `SELECT COUNT(*) AS total_count FROM Recipe r`;

    // Validate input type
    if (typeof input !== "string" && input !== undefined) {
        callback(new Error("Invalid input type"), null);
        return;
    }

    // Add input search term to conditions
    if (input) {
        conditions.push(`LOWER(r.recipe_name) LIKE ?`);
        values.push(`%${input.toLowerCase()}%`);
    }

    // Add filters for ingredients to include
    if (filters.include?.length > 0) {
        const placeholders = filters.include.map(() => "?").join(", ");
        conditions.push(`EXISTS (
            SELECT 1
            FROM contains c
            JOIN ingredients i ON c.ingredients_id = i.ingredients_id
            WHERE LOWER(i.name) IN (${placeholders})
            AND c.recipe_id = r.recipe_id
        )`);
        values.push(...filters.include.map((ingredient) => ingredient.toLowerCase()));
    }

    // Add filters for ingredients to exclude
    if (filters.exclude?.length > 0) {
        const placeholders = filters.exclude.map(() => "?").join(", ");
        conditions.push(`NOT EXISTS (
            SELECT 1
            FROM contains c
            JOIN ingredients i ON c.ingredients_id = i.ingredients_id
            WHERE LOWER(i.name) IN (${placeholders})
            AND c.recipe_id = r.recipe_id
        )`);
        values.push(...filters.exclude.map((ingredient) => ingredient.toLowerCase()));
    }

    // Add difficulty filter
    if (filters.difficulty) {
        conditions.push(`LOWER(r.difficulty_rating) = ?`);
        values.push(filters.difficulty.toLowerCase());
    }

    // Add minimum rating filter
    if (filters.rating) {
        conditions.push(`r.rating >= ?`);
        values.push(filters.rating);
    }

    // Append conditions to queries
    if (conditions.length > 0) {
        const whereClause = ` WHERE ${conditions.join(" AND ")}`;
        query += whereClause;
        countQuery += whereClause;
    }

    // Add pagination to the query
    query += ` ORDER BY r.difficulty_rating ASC, r.recipe_name ASC LIMIT ? OFFSET ?`;
    values.push(limit, (offset - 1) * limit); // Adjust the offset to start from 0-based index for SQL

    // Execute the count query to get total results
    db.connection.query(countQuery, values.slice(0, -2), (countError, countResult) => {
        if (countError) {
            console.error("Error executing count query:", countError);
            callback(countError, null);
            return;
        }

        const totalCount = countResult[0]?.total_count || 0;
        const totalPages = Math.ceil(totalCount / limit);

        // Execute the main query for paginated results
        db.connection.query(query, values, (queryError, queryResult) => {
            if (queryError) {
                console.error("Error executing search query:", queryError);
                callback(queryError, null);
                return;
            }

            // Return metadata and search results
            callback(null, {
                success: true,
                total_count: totalCount,
                total_pages: totalPages,
                current_page: Math.floor((offset - 1) / limit) + 1, // Adjust page number
                data: queryResult,
                message: queryResult.length > 0 ? "Recipes found." : "No matching recipes found."
            });
        });
    });
}

module.exports = {
    searchRecipes,
};
