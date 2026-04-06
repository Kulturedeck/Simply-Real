const fs = require('fs');
const path = require('path');

const projectName = "simply-real-za";

// Base structure
const folders = [
  "public",
  "public/images",
  "src",
  "src/posts",
  "src/components",
  "src/styles"
];

// Files
const files = {
  "package.json": JSON.stringify({
    name: projectName,
    version: "1.0.0",
    description: "Simply Real ZA - Undiscovered South Africa Local Lifestyle & Entertainment News",
    main: "index.js",
    scripts: {
      start: "node index.js"
    }
  }, null, 2),

  "index.js": `
const http = require('http');
const fs = require('fs');

const PORT = 3000;

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    const html = fs.readFileSync('./public/index.html', 'utf-8');
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(html);
  } else {
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(PORT, () => {
  console.log(\`Simply Real ZA running at http://localhost:\${PORT}\`);
});
`,

  "public/index.html": `
<!DOCTYPE html>
<html>
<head>
  <title>Simply Real ZA</title>
  <style>
    body { font-family: Arial; margin: 40px; background: #fafafa; }
    h1 { color: #111; }
    .tagline { color: #666; }
  </style>
</head>
<body>
  <h1>Simply Real ZA 🇿🇦</h1>
  <p class="tagline">
    Undiscovered South Africa Local Lifestyle & Entertainment News
  </p>

  <h2>Latest Stories</h2>
  <ul>
    <li>Hidden Gems in Cape Town You Didn’t Know About</li>
    <li>Upcoming Local Artists to Watch</li>
    <li>Street Food Spots Worth the Hype</li>
  </ul>
</body>
</html>
`,

  "README.md": `
# Simply Real ZA 🇿🇦

A blog platform focused on:
- Local lifestyle
- Entertainment news
- Undiscovered places in South Africa

## Run
\`\`\`
node index.js
\`\`\`
`
};

// Create project folder
if (!fs.existsSync(projectName)) {
  fs.mkdirSync(projectName);
}

process.chdir(projectName);

// Create folders
folders.forEach(folder => {
  fs.mkdirSync(folder, { recursive: true });
});

// Create files
for (const file in files) {
  fs.writeFileSync(file, files[file].trim());
}

console.log("✅ Simply Real ZA blog scaffold created!");
console.log("👉 Next steps:");
console.log(`cd ${projectName}`);
console.log("npm install (optional)");
console.log("node index.js");
