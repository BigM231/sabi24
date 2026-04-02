const fs = require('fs');
const path = require('path');

function processDir(dir) {
  if (!fs.existsSync(dir)) return;
  const items = fs.readdirSync(dir);
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      processDir(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      content = content.replace(/bg-sabi-dark/g, 'bg-bg-primary');
      content = content.replace(/bg-sabi-card/g, 'bg-bg-card');
      
      content = content.replace(/text-sabi-text(?!\-)/g, 'text-text-primary');
      content = content.replace(/text-sabi-text-muted/g, 'text-text-secondary');
      content = content.replace(/text-sabi-text-hint/g, 'text-text-muted');
      
      content = content.replace(/border-white\/\[[0-9.]+\]/g, 'border-border-primary');
      content = content.replace(/border-white\/[0-9]+/g, 'border-border-primary');
      
      content = content.replace(/bg-white\/5/g, 'hover:bg-bg-tertiary');
      
      fs.writeFileSync(fullPath, content, 'utf8');
    }
  }
}

try {
  processDir('c:/Users/user/Downloads/DipNova/sabi24/src/components/landing');
  processDir('c:/Users/user/Downloads/DipNova/sabi24/src/components/shared');
  processDir('c:/Users/user/Downloads/DipNova/sabi24/src/app/(marketing)');
  console.log('Migration complete.');
} catch (e) {
  console.error(e);
}
