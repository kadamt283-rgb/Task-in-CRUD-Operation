const express = require('express');
const mongoose = require('mongoose');
const app = express();
const port = 3000;

app.use(express.json());

mongoose.connect('mongodb://localhost:27017/hello-api');


const commentSchema = new mongoose.Schema({
    content: { type: String, required: true },
    author: { type: String, required: true }
}, { timestamps: true });


const postSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    comments: [commentSchema]
}, { timestamps: true });

const Post = mongoose.model('Post', postSchema);


app.get('/posts/:id', async (req, res) => {
    const post = await Post.findById(req.params.id);
    res.json(post);
});


app.post('/posts/:postId/comments', async (req, res) => {
    try {
        const post = await Post.findById(req.params.postId);
        if (!post) return res.status(404).json({ error: "Post not found" });

        post.comments.push(req.body);
        await post.save();
        res.status(201).json(post.comments[post.comments.length - 1]);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});


app.get('/posts/:postId/comments', async (req, res) => {
    try {
        const post = await Post.findById(req.params.postId);
        if (!post) return res.status(404).json({ error: "Post not found" });

        res.json(post.comments);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.post('/posts', async (req, res) => {
    const post = new Post(req.body);
    await post.save();
    res.json(post);
});

app.listen(port, () => {
    console.log(`Task 26 (Comments API) is running at http://localhost:${port}`);
});
