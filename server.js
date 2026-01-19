require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const Blog = require('./models/blog');

const app = express();
app.use(express.json());
app.use(express.static('public'));

// Connecting to database
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Connected to MongoDB Atlas'))
    .catch(err => console.error('Database connection issue:', err)); 

// 1. POST/blogs: Create a new blog post
app.post('/blogs', async (req, res) => {
    try {
        const blog = new Blog(req.body);
        await blog.save();
        res.status(201).json(blog);
    } catch (error) {
        res.status(400).json({ error: "Title and Body are required" });
    }
});

// 2. GET/blogs: All posts
app.get('/blogs', async (req, res) => {
    try {
        const blogs = await Blog.find();
        res.json(blogs);
    } catch (error) {
        res.status(500).json({ error: "Server error" });
    }
});

// 3. GET/blogs/:id: Single post by ID
app.get('/blogs/:id', async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) return res.status(404).json({ error: "Not found" });
        res.json(blog);
    } catch (error) {
        res.status(400).json({ error: "Invalid ID" });
    }
});

// 4. PUT/blogs/:id: Update post by ID
app.put('/blogs/:id', async (req, res) => {
    try {
        const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!blog) return res.status(404).json({ error: "Not found" });
        res.json(blog);
    } catch (error) {
        res.status(400).json({ error: "Update failed" });
    }
});

// 5. DELETE/blogs/:id: Delete post by ID
app.delete('/blogs/:id', async (req, res) => {
    try {
        const blog = await Blog.findByIdAndDelete(req.params.id);
        if (!blog) return res.status(404).json({ error: "Not found" });
        res.json({ message: "Deleted" });
    } catch (error) {
        res.status(500).json({ error: "Delete failed" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API: http://localhost:${PORT}`));