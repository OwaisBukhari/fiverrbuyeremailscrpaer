const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

// Create dist directory if it doesn't exist
if (!fs.existsSync(path.join(__dirname, 'dist'))) {
  fs.mkdirSync(path.join(__dirname, 'dist'));
}

// Run webpack build
console.log('Building extension...');
exec('npm run build', (error, stdout, stderr) => {
  if (error) {
    console.error(`Error: ${error.message}`);
    return;
  }
  if (stderr) {
    console.error(`stderr: ${stderr}`);
    return;
  }
  console.log(`stdout: ${stdout}`);
  console.log('Build completed successfully!');
  console.log('\nTo install the extension in Chrome:');
  console.log('1. Open Chrome and navigate to chrome://extensions/');
  console.log('2. Enable "Developer mode" in the top right corner');
  console.log('3. Click "Load unpacked" and select the "dist" folder from this project');
});