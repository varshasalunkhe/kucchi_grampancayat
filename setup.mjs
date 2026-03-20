import fs from 'fs';
import path from 'path';

const root = 'c:/Namrata/kuchi_grampanchayat';

const ensureDir = (dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
};

// Folders
ensureDir(path.join(root, 'backend/src/controllers'));
ensureDir(path.join(root, 'backend/src/models'));
ensureDir(path.join(root, 'backend/src/routes'));
ensureDir(path.join(root, 'backend/src/db'));

ensureDir(path.join(root, 'web/components'));
ensureDir(path.join(root, 'web/pages'));
ensureDir(path.join(root, 'web/public'));

ensureDir(path.join(root, 'mobile'));

// --- BACKEND FILES ---
fs.writeFileSync(path.join(root, 'backend', 'package.json'), JSON.stringify({
  "name": "grampanchayat-backend",
  "version": "1.0.0",
  "main": "src/server.js",
  "scripts": { "start": "node src/server.js" },
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1",
    "pg": "^8.11.3",
    "sequelize": "^6.33.0"
  }
}, null, 2));

fs.writeFileSync(path.join(root, 'backend', 'src', 'server.js'), `
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok', message: 'Backend is running' }));

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(\`Server running on port \${port}\`));
`);

fs.writeFileSync(path.join(root, 'backend', '.env'), \`
PORT=5000
DATABASE_URL=postgres://user:pass@localhost:5432/grampanchayat
\`);

// --- WEB FILES ---
fs.writeFileSync(path.join(root, 'web', 'package.json'), JSON.stringify({
  "name": "grampanchayat-web",
  "version": "1.0.0",
  "scripts": { "dev": "next dev", "build": "next build", "start": "next start" },
  "dependencies": {
    "next": "14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  }
}, null, 2));

fs.writeFileSync(path.join(root, 'web', 'pages', 'index.js'), \`
import React from 'react';

export default function Home() {
  return (
    <div style={{ fontFamily: 'sans-serif', margin: '0 auto', maxWidth: '1200px', padding: '20px' }}>
      <h1>कुची ग्रामपंचायत - Kuchi Grampanchayat</h1>
      <p>Welcome to the digital portal.</p>
      <ul>
        <li>जन्म-मृत्यु नोंद, रहिवाशी दाखला, कुटुंब नोंद</li>
        <li>घरपट्टी / पाणीपट्टी माहिती व डिजिटल पावत्या</li>
        <li>नागरिक तक्रार नोंदणी व तक्रार स्थिती ट्रॅकिंग</li>
        <li>शासकीय योजना माहिती व लाभार्थी ट्रॅगकिंग</li>
        <li>ग्रामपंचायत नोटीस, ग्रामसभा माहिती</li>
      </ul>
    </div>
  );
}
\`);

// --- MOBILE FILES ---
fs.writeFileSync(path.join(root, 'mobile', 'package.json'), JSON.stringify({
  "name": "grampanchayat-mobile",
  "main": "App.js",
  "dependencies": {
    "expo": "~49.0.15",
    "react-native": "0.72.6",
    "react": "18.2.0"
  }
}, null, 2));

fs.writeFileSync(path.join(root, 'mobile', 'App.js'), \`
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>कुची ग्रामपंचायत Mobile App</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
\`);

console.log('Project scaffolded successfully.');
