# HTMLViz — Web Structure Visualizer

A web-based port of your Processing sketch. Enter any URL and see its HTML structure visualized as an interactive force-directed graph.

## Project Structure

```
htmlviz/
├── server.js        ← Node.js backend (fetches & parses HTML)
├── package.json     ← Dependencies
└── public/
    └── index.html   ← p5.js frontend (visualization)
```

## Running Locally

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

3. Open your browser at:
```
http://localhost:3000
```

## Deploying to the Web

### Option A — Railway (easiest, free tier available)
1. Go to https://railway.app and sign up
2. Click "New Project" → "Deploy from GitHub repo"
3. Push this folder to a GitHub repo and connect it
4. Railway auto-detects Node.js and deploys it
5. You get a public URL like `https://htmlviz-production.up.railway.app`

### Option B — Render (also free tier)
1. Go to https://render.com and sign up
2. New → Web Service → connect your GitHub repo
3. Build command: `npm install`
4. Start command: `npm start`
5. You get a public URL automatically

### Option C — Heroku
1. Install Heroku CLI
2. Run:
```bash
heroku create
git push heroku main
```

## Color Legend

| Color  | Tag |
|--------|-----|
| White  | `<html>` |
| Green  | `<div>` |
| Blue   | `<a>` links |
| Red    | `<table>` / `<tr>` / `<td>` |
| Orange | `<p>` / `<br>` |
| Purple | `<img>` |
| Yellow | `<form>` / `<input>` / `<select>` |
| Gray   | everything else |
