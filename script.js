const form = document.getElementById("blogForm");

if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        let title = document.getElementById("title").value.trim();
        let author = document.getElementById("author").value.trim();
        let content = document.getElementById("content").value.trim();
        let messageEl = document.getElementById("message");

        if (title.length < 3) {
            messageEl.style.color = "red";
            messageEl.textContent = "Title must be at least 3 characters.";
            return;
        }
        if (author.length < 2) {
            messageEl.style.color = "red";
            messageEl.textContent = "Please enter a valid author name.";
            return;
        }
        if (content.length < 10) {
            messageEl.style.color = "red";
            messageEl.textContent = "Content must be at least 10 characters.";
            return;
        }

        messageEl.style.color = "green";
        messageEl.textContent = "Form validated! (Backend connection added on Day 6)";
        console.log({ title, author, content });
    });
}