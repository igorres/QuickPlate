class Conversion {
    // Static unit conversion table relative to grams
    static unitConversion = {
        g: 1, // grams
        kg: 1000, // kilograms to grams
        mg: 0.001, // milligrams to grams
        lb: 453.592, // pounds to grams
        oz: 28.3495, // ounces to grams
    };

    /**
     * Convert a given amount from the specified units to grams.
     * @param {number} amount - The quantity to convert.
     * @param {string} unit - The unit of the quantity.
     * @returns {number} - The amount converted to grams.
     */
    static convert(amount, unit) {
        const conversionFactor = Conversion.unitConversion[unit.toLowerCase()];
        if (!conversionFactor) {
            throw new Error(`Unit "${unit}" not recognized for conversion.`);
        }
        return amount * conversionFactor;
    }
}

module.exports = {Conversion};