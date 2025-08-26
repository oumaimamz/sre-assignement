const fs = require('fs');
const jwt = require('jsonwebtoken');
const path = require('path');

// Load public key
const publicKey = fs.readFileSync(path.join(__dirname, '../keys/public.key'));

function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.sendStatus(401);

    jwt.verify(token, publicKey, { algorithms: ['RS256'] }, (err, user) => {
        if (err) return res.sendStatus(403); // invalid token
        req.user = user;
        next();
    });
}

module.exports = authenticateToken;
