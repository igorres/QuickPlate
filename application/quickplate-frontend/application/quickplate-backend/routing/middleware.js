module.exports = (req, res, next) => {
    console.log(`Request to: ${req.originalUrl}`);
    next();
}

const jwt = require("jsonwebtoken");

const authenticateToken = (req ,res, next) => {
    const token = req.header("Authorization")?.split(" ")[1];
    if (!token) {
        return res.status(403).json({ message: "No Token"});
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if(err) {
            return res.status(403).json({ message: "Invalid Token" });
        }
        req.user = { id: decoded.id };
        next();
    });
};

module.exports = { authenticateToken };



