const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const { verifyToken } = require('../middleware/auth');

router.post('/', contactController.createContactMessage);
router.get('/', verifyToken, contactController.getAllMessages);
router.patch('/:id/read', verifyToken, contactController.markAsRead);
router.delete('/:id', verifyToken, contactController.deleteMessage);

module.exports = router;
