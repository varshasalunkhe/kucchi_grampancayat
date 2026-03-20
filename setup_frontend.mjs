import fs from 'fs';
import path from 'path';

const root = 'c:/Namrata/kuchi_grampanchayat/web';

const ensureDir = (dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
};

ensureDir(path.join(root, 'pages'));
ensureDir(path.join(root, 'styles'));
ensureDir(path.join(root, 'components'));

// globals.css
fs.writeFileSync(path.join(root, 'styles', 'globals.css'), \`@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700;800&family=Inter:wght@400;500;600;700&display=swap');

:root {
  --primary-color: #274f2b;  /* Dark green */
  --secondary-color: #e67e22; /* Orange */
  --bg-light: #ffffff;
  --bg-gray: #f9fafb;
  --text-dark: #1f2937;
  --text-muted: #6b7280;
  --border-light: #e5e7eb;
  --card-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
}

* {
  box-sizing: border-box;
  padding: 0;
  margin: 0;
}

body {
  font-family: 'Inter', sans-serif;
  background-color: var(--bg-light);
  color: var(--text-dark);
  min-height: 100vh;
  overflow-x: hidden;
  line-height: 1.5;
}

h1, h2, h3, h4, h5, h6 {
  font-family: 'Outfit', sans-serif;
  font-weight: 700;
  color: var(--primary-color);
  letter-spacing: -0.01em;
}

a {
  color: inherit;
  text-decoration: none;
}

.section {
  padding: 5rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.card {
  background: #ffffff;
  border: 1px solid var(--border-light);
  border-radius: 12px;
  box-shadow: var(--card-shadow);
  padding: 1.5rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}
\`);

console.log('Frontend setup script updated based on screenshots. To apply the new UI completely start the web application by running npm run dev inside web folder.');
