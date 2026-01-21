const express = require('express');
const controller = require('../controller/users.controller');


const router = express.Router();

const asyncHandler = require('../utils/asyncHandler');

router.get('/', asyncHandler(controller.getUsers));
router.get('/:id', asyncHandler(controller.getUserById));
router.post('/', asyncHandler(controller.createUser));
router.put('/:id', asyncHandler(controller.updateUser));
router.delete('/:id', asyncHandler(controller.deleteUser));

module.exports = router;