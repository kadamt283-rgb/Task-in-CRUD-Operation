const express = require('express');
const mongoose = require('mongoose');
const app = express();
const port = 3000;

app.use(express.json());

mongoose.connect('mongodb://localhost:27017/hello-api');


const postSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    tags: [String],
    createdAt: { type: Date, default: Date.now }
});

const Post = mongoose.model('Post', postSchema);


app.get('/posts', async (req, res) => {
    try {
        const { sortBy, order, tag } = req.query;

     
        const filter = {};
        if (tag) {
            filter.tags = tag; 
        }

       
        const sort = {};
        if (sortBy) {
            sort[sortBy] = order === 'desc' ? -1 : 1;
        } else {
            sort.createdAt = -1; 
        }

        const posts = await Post.find(filter).sort(sort);
        res.json(posts);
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
    console.log(`Task 28 (Sort and Filter API) is running at http://localhost:${port}`);
});
