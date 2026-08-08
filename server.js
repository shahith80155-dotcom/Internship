const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(__dirname));

let blogs = []; // in-memory array

app.post("/add-blog", (req, res) => {
    const { title, author, content } = req.body;

    const newBlog = {
        id: blogs.length > 0 ? blogs[blogs.length - 1].id + 1 : 1,
        title,
        author,
        content
    };

    blogs.push(newBlog);

    res.json({
        message: "Blog Added Successfully!",
        blog: newBlog
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});