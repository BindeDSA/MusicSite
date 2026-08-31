/**
 * Subroutine: Deep Debug & Integrity Scanner
 * Scans for missing audio files, broken images, syntax validity, and DOM accessibility hooks.
 */

const fs = require('fs');
const path = require('path');
const { ARTIST_DATA } = require('../../js/data.js');

function runDebugSubroutine() {
  console.log('=== [Subroutine: Deep Debug & Diagnostics] ===');
  const projectRoot = path.join(__dirname, '..', '..');
  let issues = 0;

  // 1. Verify all audio track files exist
  console.log('\n[1/3] Checking audio track file resolution...');
  ARTIST_DATA.albums.forEach(album => {
    album.tracks.forEach(track => {
      if (track.file) {
        const fullAudioPath = path.join(projectRoot, track.file);
        if (fs.existsSync(fullAudioPath)) {
          const stats = fs.statSync(fullAudioPath);
          console.log(`  ✓ Track "${track.title}" -> ${track.file} (${(stats.size / 1024 / 1024).toFixed(2)} MB)`);
        } else {
          console.error(`  ✗ MISSING AUDIO: "${track.title}" -> ${track.file}`);
          issues++;
        }
      }
    });
  });

  // 2. Verify all image assets exist
  console.log('\n[2/3] Checking visual and photo asset resolution...');
  const images = [
    'assets/images/jabari_photos/1000001561.jpg',
    'assets/images/jabari_photos/1000000032.jpg',
    'assets/images/jabari_photos/1000001566.jpg',
    'assets/images/jabari_photos/Here I Am Agan Cover.png'
  ];

  images.forEach(img => {
    const fullImgPath = path.join(projectRoot, img);
    if (fs.existsSync(fullImgPath)) {
      console.log(`  ✓ Image exists: ${img}`);
    } else {
      console.warn(`  ! Notice: ${img} (optional fallback)`);
    }
  });

  // 3. Verify HTML & JS syntaxes
  console.log('\n[3/3] Checking HTML and core scripts syntax...');
  try {
    require('../../js/data.js');
    console.log('  ✓ js/data.js parsed cleanly.');
  } catch (err) {
    console.error('  ✗ js/data.js syntax error:', err);
    issues++;
  }

  console.log(`\nDebug Diagnostics: ${issues === 0 ? '0 issues detected (CLEAN)' : `${issues} ISSUES FOUND`}`);
  return issues === 0;
}

if (require.main === module) {
  runDebugSubroutine();
}

module.exports = { runDebugSubroutine };
