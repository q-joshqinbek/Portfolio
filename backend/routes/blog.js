const express = require('express');
const router = express.Router();
const blogController = require('../controllers/blogController');
const { verifyToken } = require('../middleware/auth');

router.get('/', blogController.getAllBlogPosts);
router.get('/:id', blogController.getBlogPost);
router.post('/', verifyToken, blogController.createBlogPost);
router.put('/:id', verifyToken, blogController.updateBlogPost);
router.delete('/:id', verifyToken, blogController.deleteBlogPost);

module.exports = router;
