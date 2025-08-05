const express = require('express');
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware.js");

const { createPostController } = require("../controllers/postController.js");

const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() })

/* POST /api/posts [protected] {image-file}*/
router.post('/',
    authMiddleware, /* req.user = userData  <-yeh jo data hai wo "createPostController" mein bhi jayega*/
    upload.single("image"), // Yeh image file ko read karega aur req.file mein store karega. Yeh multer ka use hai jo file upload ke liye hota hai.
    createPostController
);

module.exports = router;