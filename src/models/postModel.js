const mongoose = require('mongoose');

const postSchema = mongoose.Schema({
    image: String,
    caption: String,
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users" //MongoDB mein "users" collection dikha rha hai userModel ka issi liye "users" use kiya hun
    }
});

module.exports = mongoose.model('Post', postSchema);