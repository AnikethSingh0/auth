const express = require('express');
const router = express.Router();
const userController = require('../controllers/index');
const userControllerInstance = new userController();

router.post('/signup', userControllerInstance.createUser);

module.exports = router;
