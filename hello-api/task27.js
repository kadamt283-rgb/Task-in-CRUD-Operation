const express = require('express');
const mongoose = require('mongoose');
const app = express();
const port = 3000;

app.use(express.json());

mongoose.connect('mongodb://localhost:27017/hello-api');

const postSchema = new mongoose.Schema({
    title: String,
    content: String,
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
});

const Post = mongoose.model('Post', postSchema);

app.get('/posts/:id', async (req, res) => {
    const post = await Post.findById(req.params.id);
    res.json(post);
});

app.post('/posts/:postId/like', async (req, res) => {
    try {
        const { userId } = req.body; 
        if (!userId) return res.status(400).json({ error: "User ID required" });

        const post = await Post.findById(req.params.postId);
        if (!post) return res.status(404).json({ error: "Post not found" });

        
        const hasLiked = post.likes.includes(userId);

        if (hasLiked) {
            
            await Post.findByIdAndUpdate(req.params.postId, {
                $pull: { likes: userId }
            });
            res.json({ message: "Post unliked" });
        } else {
            
            await Post.findByIdAndUpdate(req.params.postId, {
                $addToSet: { likes: userId }
            });
            res.json({ message: "Post liked" });
        }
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
    console.log(`Task 27 (Like API) is running at http://localhost:${port}`);
});
