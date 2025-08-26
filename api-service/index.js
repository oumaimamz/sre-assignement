const express = require('express');
const app = express();
const usersRouter = require('./routes/users');

app.use(express.json());

// Routes
app.use('/users', usersRouter);

app.listen(3000, '0.0.0.0', () => {
    console.log('API service running on port 3000');
});
