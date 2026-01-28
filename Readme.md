# Student Task Manager

## 1. Project Title & Goal

A simple full-stack web application that allows students to add and view homework tasks using a single-page interface.

## 2. Setup Instructions

**Backend** — run these commands:

```bash
cd Backend
npm install
node server.js
```

**Frontend** — open `Frontend/index.html` in a web browser (with the backend running).

## 3. The Logic (How you thought)

**Why did you choose this approach?**  
I chose a REST-based backend using Node.js and Express with a static frontend built from HTML, CSS, and vanilla JavaScript. This keeps the app lightweight while showing core full-stack ideas: API communication, data persistence, and single-page behavior without reloads.

**What was the hardest bug you faced, and how did you fix it?**  
The hardest issue was a JSON parsing error caused by an empty `tasks.json` file. An empty file is not valid JSON, so the backend failed when reading it. I fixed it by initializing the file with an empty array `[]` and restarting the server.

## 4. Output Screenshots

Screenshots showing the application working with tasks added:

![Additional output view](Screenshots/screenshot3.png)

## 5. Future Improvements

If I had 2 more days, I would:

- Add **task update and delete** functionality
- Replace JSON file storage with **MongoDB**
- Improve the UI using **React** and better styling
