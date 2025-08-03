const express = require('express');
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware.js");

const { createPostController } = require("../controllers/postController.js");

const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() })

/* POST /api/posts [protected] {image-file}*/
router.post('/',
    authMiddleware, /* req.user = userData  <-yeh jo data hai wo "createPostController" mein bhi jayega*/
    upload.single("image"),
    createPostController
);

module.exports = router;