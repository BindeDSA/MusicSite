/**
 * Subroutine 1: Asset & File Integrity Validator
 * Checks that all HTML, CSS, JS, images, and artist dossiers are present and valid.
 */

const fs = require('fs');
const path = require('path');

function checkAssets() {
  console.log('\n--- [Subroutine 1: Asset & File Integrity] ---');
  const root = path.join(__dirname, '..');
  
  const requiredFiles = [
    'index.html',
    'css/main.css',
    'css/components.css',
    'css/player.css',
    'js/data.js',
    'js/audio-player.js',
    'js/app.js',
    'artist_info/jabari_nuruddin_profile.md',
    'assets/images/artist_portrait.jpg',
    'assets/images/album_midnight_reverie.jpg',
    'assets/images/album_binary_horizon.jpg',
    'assets/images/album_stuck.jpg'
  ];

  let passed = 0;
  let failed = 0;

  requiredFiles.forEach(file => {
    const fullPath = path.join(root, file);
    if (fs.existsSync(fullPath)) {
      const stats = fs.statSync(fullPath);
      if (stats.size > 0) {
        console.log(`  ✓ [EXISTS & NON-EMPTY] ${file} (${stats.size} bytes)`);
        passed++;
      } else {
        console.error(`  ✗ [EMPTY FILE] ${file}`);
        failed++;
      }
    } else {
      console.error(`  ✗ [MISSING] ${file}`);
      failed++;
    }
  });

  console.log(`Asset Check: ${passed} passed, ${failed} failed.`);
  return failed === 0;
}

if (require.main === module) {
  checkAssets();
}

module.exports = { checkAssets };
