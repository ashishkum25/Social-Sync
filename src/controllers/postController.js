const postModel = require("../models/postModel.js");
const generateCaption = require("../service/aiService.js");
const uploadFile = require("../service/storageService.js");
const { v4: uuidv4 } = require('uuid');

const createPostController = async (req, res) => {
    const file = req.file;
    console.log("File received:", file);

    const base64Image = new Buffer.from(file.buffer).toString('base64');// Convert the image buffer to a base64 string

    /*  const caption = await generateCaption(base64Image);
     const result = await uploadFile(file.buffer, `${uuidv4()}`); */

    const [ caption, result ] = await Promise.all([
        generateCaption(base64Image),//Yaha pe aiService ka use ho rha hai
        uploadFile(file.buffer, `${uuidv4()}`)//Yaha pe storageService ka use ho rha hai image and image ka filename ko imagekit mein upload karne ke liye
    ]);

    const post = await postModel.create({
        caption: caption,
        image: result.url,
        user: req.user._id
    });

    res.status(201).json({
        message: "Post created successfully",
        post
    });
};


module.exports = { createPostController };