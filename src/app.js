const express = require('express');
const app = express()

const authRoutes = require('./routes/authRoutes.js');
const postRoutes = require("./routes/postRoutes.js");

const cookieParser = require('cookie-parser');
app.use(cookieParser());

app.use(express.json());


app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);


module.exports = app;