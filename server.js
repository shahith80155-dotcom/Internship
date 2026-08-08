const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, "blogs.json");

app.use(express.json());
app.use(express.static(__dirname));

// Ensure blogs.json exists
if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, "[]");
}

// Helper: load blogs from file
function loadBlogs() {
    try {
        const data = fs.readFileSync(DATA_FILE, "utf-8");
        return JSON.parse(data);
    } catch (err) {
        console.error("Error reading blogs.json:", err);
        return [];
    }
}

// Helper: save blogs to file
function saveBlogs(blogs) {
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(blogs, null, 2));
    } catch (err) {
        console.error("Error writing blogs.json:", err);
    }
}

// Add Blog
app.post("/add-blog", (req, res) => {
    try {
        const blogs = loadBlogs();
        const { title, author, content } = req.body;

        if (!title || !author || !content) {
            return res.status(400).json({ message: "Title, author, and content are required." });
        }

        const newBlog = {
            id: blogs.length > 0 ? blogs[blogs.length - 1].id + 1 : 1,
            title,
            author,
            content
        };

        blogs.push(newBlog);
        saveBlogs(blogs);

        res.json({ message: "Blog Added Successfully!", blog: newBlog });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error while adding blog." });
    }
});

// View All Blogs
app.get("/blogs", (req, res) => {
    try {
        const blogs = loadBlogs();
        res.json(blogs);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error while fetching blogs." });
    }
});

// View Single Blog
app.get("/blogs/:id", (req, res) => {
    try {
        const blogs = loadBlogs();
        const blogId = parseInt(req.params.id);
        const blog = blogs.find(b => b.id === blogId);

        if (!blog) {
            return res.status(404).json({ message: "Blog not found" });
        }

        res.json(blog);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error while fetching blog." });
    }
});

// Update Blog
app.put("/blogs/:id", (req, res) => {
    try {
        const blogs = loadBlogs();
        const blogId = parseInt(req.params.id);
        const blog = blogs.find(b => b.id === blogId);

        if (!blog) {
            return res.status(404).json({ message: "Blog not found" });
        }

        const { title, author, content } = req.body;
        if (title) blog.title = title;
        if (author) blog.author = author;
        if (content) blog.content = content;

        saveBlogs(blogs);

        res.json({ message: "Blog updated successfully!", blog });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error while updating blog." });
    }
});

// Delete Blog
app.delete("/blogs/:id", (req, res) => {
    try {
        const blogs = loadBlogs();
        const blogId = parseInt(req.params.id);
        const index = blogs.findIndex(b => b.id === blogId);

        if (index === -1) {
            return res.status(404).json({ message: "Blog not found" });
        }

        blogs.splice(index, 1);
        saveBlogs(blogs);

        res.json({ message: "Blog deleted successfully!" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error while deleting blog." });
    }
});

// 404 handler for unknown routes
app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});