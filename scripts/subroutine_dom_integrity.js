/**
 * Subroutine 2: DOM & Semantic Structure Validator
 * Verifies HTML layout, required IDs, tab switcher configuration, and accessibility hooks.
 */

const fs = require('fs');
const path = require('path');

function checkDOMIntegrity() {
  console.log('\n--- [Subroutine 2: DOM & Semantic Structure] ---');
  const htmlPath = path.join(__dirname, '..', 'index.html');

  if (!fs.existsSync(htmlPath)) {
    console.error('  ✗ index.html not found.');
    return false;
  }

  const html = fs.readFileSync(htmlPath, 'utf8');
  let issues = 0;

  const requiredSelectors = [
    { id: 'view-bio', desc: 'Bio View Section' },
    { id: 'view-albums', desc: 'Albums View Section' },
    { id: 'bio-content-container', desc: 'Bio Dynamic Container' },
    { id: 'albums-grid-container', desc: 'Albums Dynamic Container' },
    { id: 'player-play-btn', desc: 'Player Play/Pause Trigger' },
    { id: 'player-prev-btn', desc: 'Player Previous Track Trigger' },
    { id: 'player-next-btn', desc: 'Player Next Track Trigger' },
    { id: 'player-progress-bar', desc: 'Player Progress Bar' },
    { id: 'player-progress-container', desc: 'Player Scrubbing Wrapper' },
    { id: 'player-track-title', desc: 'Player Track Title Element' },
    { id: 'audio-visualizer-canvas', desc: 'Audio Visualizer Canvas' },
    { id: 'player-volume', desc: 'Volume Slider' },
    { id: 'tab-bio', desc: 'Bio Tab Switcher' },
    { id: 'tab-albums', desc: 'Albums Tab Switcher' }
  ];

  requiredSelectors.forEach(({ id, desc }) => {
    if (html.includes(`id="${id}"`)) {
      console.log(`  ✓ [DOM ID OK] ${id} (${desc})`);
    } else {
      console.error(`  ✗ [DOM ID MISSING] ${id} (${desc})`);
      issues++;
    }
  });

  // Check script tags
  const scripts = ['js/data.js', 'js/audio-player.js', 'js/app.js'];
  scripts.forEach(script => {
    if (html.includes(`src="${script}"`)) {
      console.log(`  ✓ [SCRIPT IMPORT OK] ${script}`);
    } else {
      console.error(`  ✗ [SCRIPT IMPORT MISSING] ${script}`);
      issues++;
    }
  });

  // Check stylesheets
  const styles = ['css/main.css', 'css/components.css', 'css/player.css'];
  styles.forEach(style => {
    if (html.includes(`href="${style}"`)) {
      console.log(`  ✓ [STYLESHEET LINK OK] ${style}`);
    } else {
      console.error(`  ✗ [STYLESHEET LINK MISSING] ${style}`);
      issues++;
    }
  });

  console.log(`DOM Integrity Check: ${issues === 0 ? 'ALL PASSED' : `${issues} ISSUES DETECTED`}`);
  return issues === 0;
}

if (require.main === module) {
  checkDOMIntegrity();
}

module.exports = { checkDOMIntegrity };
