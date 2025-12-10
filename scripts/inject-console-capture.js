const fs = require('fs');
const path = require('path');

const consoleScriptPath = path.join(__dirname, '..', 'public', 'dashboard-console-capture.js');
const consoleScript = fs.readFileSync(consoleScriptPath, 'utf8');

const outDir = path.join(__dirname, '..', '.next', 'server', 'app');

function injectScript(filePath) {
  if (!fs.existsSync(filePath)) return;
  
  let content = fs.readFileSync(filePath, 'utf8');
  
  if (content.includes('dashboard-console-capture')) return;
  
  const scriptTag = `<script>${consoleScript}</script>`;
  content = content.replace('</head>', `${scriptTag}</head>`);
  
  fs.writeFileSync(filePath, content, 'utf8');
}

function walkDir(dir) {
  if (!fs.existsSync(dir)) return;
  
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      walkDir(filePath);
    } else if (file.endsWith('.html')) {
      injectScript(filePath);
    }
  });
}

walkDir(outDir);
console.log('Console capture script injected successfully');