const express = require('express');
const app = express();
const userRoutes = require('./routes/index');
const startServer = () => {
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
    app.use('/user', userRoutes);
    app.listen(3000, () => {
        console.log('Server is running on port 3000');
    });
};
startServer();
