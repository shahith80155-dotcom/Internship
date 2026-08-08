// ===== ADD BLOG (used on add-blog.html) =====
const form = document.getElementById("blogForm");

if (form) {
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const title = document.getElementById("title").value.trim();
        const author = document.getElementById("author").value.trim();
        const content = document.getElementById("content").value.trim();
        const messageEl = document.getElementById("message");

        if (title.length < 3 || author.length < 2 || content.length < 10) {
            messageEl.style.color = "red";
            messageEl.textContent = "Please fill all fields correctly.";
            return;
        }

        try {
            const response = await fetch("/add-blog", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ title, author, content })
            });

            const data = await response.json();

            if (!response.ok) {
                messageEl.style.color = "red";
                messageEl.textContent = data.message || "Something went wrong.";
                return;
            }

            messageEl.style.color = "green";
            messageEl.textContent = data.message;
            form.reset();
        } catch (err) {
            console.error("Error adding blog:", err);
            messageEl.style.color = "red";
            messageEl.textContent = "Could not connect to server.";
        }
    });
}

// ===== VIEW / EDIT / DELETE BLOGS (used on blog.html) =====
const container = document.getElementById("blog-list");

if (container) {
    loadBlogs();
}

async function loadBlogs() {
    try {
        const response = await fetch("/blogs");
        const blogs = await response.json();

        container.innerHTML = "";

        if (blogs.length === 0) {
            container.innerHTML = "<p>No blogs yet. Add one from the Add Blog page.</p>";
            return;
        }

        blogs.forEach(blog => {
            const article = document.createElement("article");
            article.innerHTML = `
                <h2 class="blog-title">${blog.title}</h2>
                <p><strong>Author:</strong> <span class="blog-author">${blog.author}</span></p>
                <p class="blog-content">${blog.content}</p>
                <button class="edit-btn" data-id="${blog.id}">Edit</button>
                <button class="delete-btn" data-id="${blog.id}">Delete</button>
            `;
            container.appendChild(article);
        });

        attachButtonEvents();
    } catch (err) {
        console.error("Error loading blogs:", err);
        container.innerHTML = "<p>Error loading blogs. Please check the server.</p>";
    }
}

function attachButtonEvents() {
    document.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            if (confirm("Are you sure you want to delete this blog?")) {
                deleteBlog(id);
            }
        });
    });

    document.querySelectorAll(".edit-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            const article = btn.closest("article");
            const currentTitle = article.querySelector(".blog-title").textContent;
            const currentContent = article.querySelector(".blog-content").textContent;

            const newTitle = prompt("Edit title:", currentTitle);
            if (newTitle === null) return;

            const newContent = prompt("Edit content:", currentContent);
            if (newContent === null) return;

            updateBlog(id, newTitle, newContent);
        });
    });
}

async function deleteBlog(id) {
    try {
        const response = await fetch(`/blogs/${id}`, { method: "DELETE" });
        const data = await response.json();
        console.log(data.message);
        loadBlogs();
    } catch (err) {
        console.error("Error deleting blog:", err);
    }
}

async function updateBlog(id, title, content) {
    try {
        const response = await fetch(`/blogs/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, content })
        });
        const data = await response.json();
        console.log(data.message);
        loadBlogs();
    } catch (err) {
        console.error("Error updating blog:", err);
    }
}