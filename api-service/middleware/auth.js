const fs = require('fs');
const jwt = require('jsonwebtoken');
const path = require('path');

// Load public key
const publicKey = fs.readFileSync(path.join(__dirname, '../keys/public.key'));

function authenticateToken(req, res, next) {
	const authHeader = req.headers['authorization'];
	const token = authHeader && authHeader.split(' ')[1];

	if (!token) return res.sendStatus(401);

	jwt.verify(token, publicKey, { algorithms: ['RS256'] }, (err, payload) => {
		if (err) return res.sendStatus(403); // invalid token

		// Normalize expected fields: prefer explicit username, fallback to subject (sub)
		const normalizedUser = {
			...payload,
			username: payload.username || payload.sub,
		};

		// Attach normalized claims to request
		req.user = normalizedUser;
		next();
	});
}

module.exports = authenticateToken;
