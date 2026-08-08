const form = document.getElementById("blogForm");

if (form) {
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        let title = document.getElementById("title").value.trim();
        let author = document.getElementById("author").value.trim();
        let content = document.getElementById("content").value.trim();
        let messageEl = document.getElementById("message");

        if (title.length < 3 || author.length < 2 || content.length < 10) {
            messageEl.style.color = "red";
            messageEl.textContent = "Please fill all fields correctly.";
            return;
        }

        let response = await fetch("/add-blog", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, author, content })
        });

        let data = await response.json();
        messageEl.style.color = "green";
        messageEl.textContent = data.message;
        form.reset();
    });
}

// ✅ Now outside — runs on every page that has #blog-list
async function loadBlogs() {
    let container = document.getElementById("blog-list");
    if (!container) return;

    let response = await fetch("/blogs");
    let blogs = await response.json();

    container.innerHTML = "";

    if (blogs.length === 0) {
        container.innerHTML = "<p>No blogs yet.</p>";
        return;
    }

    blogs.forEach(blog => {
        container.innerHTML += `
            <article>
                <h2>${blog.title}</h2>
                <p><strong>Author:</strong> ${blog.author}</p>
                <p>${blog.content}</p>
            </article>
        `;
    });
}

loadBlogs();