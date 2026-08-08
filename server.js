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
app.put("/blogs/:id", (req, res) => {
    const blogId = parseInt(req.params.id);
    const blog = blogs.find(b => b.id === blogId);

    if (!blog) {
        return res.status(404).json({ message: "Blog not found" });
    }

    const { title, author, content } = req.body;
    if (title) blog.title = title;
    if (author) blog.author = author;
    if (content) blog.content = content;

    res.json({ message: "Blog updated successfully!", blog });
});
app.delete("/blogs/:id", (req, res) => {
    const blogId = parseInt(req.params.id);
    const index = blogs.findIndex(b => b.id === blogId);

    if (index === -1) {
        return res.status(404).json({ message: "Blog not found" });
    }

    blogs.splice(index, 1);
    res.json({ message: "Blog deleted successfully!" });
});
// Add this route to Day 6's server.js
app.get("/blogs", (req, res) => {
    res.json(blogs);
});
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});