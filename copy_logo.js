const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, 'icons', 'Rajmala_logo.png');
const dest = path.join(__dirname, 'icons', 'logo.png');

try {
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log('Successfully copied logo to', dest);
  } else {
    console.error('Source logo file does not exist at', src);
  }
} catch (e) {
  console.error('Error copying file:', e);
}
