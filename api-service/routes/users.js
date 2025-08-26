const express = require('express');
const router = express.Router();
const authenticateToken = require('../middleware/auth');
const db = require('../database');

router.get('/', authenticateToken, async (req, res) => {
    try {
        // Get user profile from database
        const result = await db.query(
            'SELECT id, username, email, created_at FROM users WHERE username = $1',
            [req.user.username]
        );
        
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'User not found' });
        }
        
        const user = result.rows[0];
        res.json({ 
            message: `Hello ${user.username}, this is protected data.`,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                created_at: user.created_at
            }
        });
    } catch (error) {
        console.error('Database error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

router.get('/images', authenticateToken, async (req, res) => {
    try {
        // Get user's images from database
        const result = await db.query(
            `SELECT i.id, i.filename, i.original_filename, i.file_path, 
                    i.file_size, i.mime_type, i.uploaded_at 
             FROM images i 
             JOIN users u ON i.user_id = u.id 
             WHERE u.username = $1`,
            [req.user.username]
        );
        
        res.json({ 
            images: result.rows,
            count: result.rows.length
        });
    } catch (error) {
        console.error('Database error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

module.exports = router;
