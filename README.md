# Simple Blog Management System

A full-stack blog platform built with Node.js, Express, HTML, CSS, and JavaScript, developed as part of the Codomax Digital Solutions Full Stack Development Internship.

## Features
- Add, view, edit, and delete blog posts
- Client-side form validation
- REST API backend with persistent JSON file storage
- Responsive design with smooth animations and hover effects
- Error handling on both frontend and backend

## Tech Stack
- **Frontend:** HTML, CSS, JavaScript (Fetch API)
- **Backend:** Node.js, Express.js
- **Storage:** JSON file (blogs.json)

## Setup Instructions
1. Clone the repository
```bash
   git clone https://github.com/shahith80155-dotcom/Internship.git
   cd Internship
```
2. Install dependencies
```bash
   npm install
```
3. Run the server
```bash
   node server.js
```
4. Open in browser: `http://localhost:3000`

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | /blogs | Get all blogs |
| GET | /blogs/:id | Get a single blog |
| POST | /add-blog | Create a new blog |
| PUT | /blogs/:id | Update an existing blog |
| DELETE | /blogs/:id | Delete a blog |

## Live Demo
Open in browser: `https://internship-lb05.onrender.com/`

## Author
Shahith — Full Stack Development Intern, Codomax Digital Solutions