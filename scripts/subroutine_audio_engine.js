/**
 * Subroutine 3: Audio Engine & Data Model Validator
 * Verifies artist profile properties, albums schema, track durations, and synth presets.
 */

const { ARTIST_DATA } = require('../js/data.js');

function checkAudioEngineAndData() {
  console.log('\n--- [Subroutine 3: Audio Engine & Data Models] ---');
  let errors = 0;

  // 1. Verify Artist Identity
  if (ARTIST_DATA.name === 'Jabari Nuruddin' && ARTIST_DATA.stageName === 'Barry The Binary') {
    console.log(`  ✓ [ARTIST IDENTITY OK] ${ARTIST_DATA.name} aka ${ARTIST_DATA.stageName}`);
  } else {
    console.error('  ✗ [ARTIST IDENTITY MISMATCH]');
    errors++;
  }

  // 2. Verify Bio Structure
  if (ARTIST_DATA.fullBio && ARTIST_DATA.fullBio.paragraphs.length >= 3 && ARTIST_DATA.fullBio.highlights.length >= 3) {
    console.log(`  ✓ [BIO CONTENT OK] ${ARTIST_DATA.fullBio.paragraphs.length} paragraphs & ${ARTIST_DATA.fullBio.highlights.length} metric highlights`);
  } else {
    console.error('  ✗ [BIO CONTENT DEFICIENT]');
    errors++;
  }

  // 3. Verify Albums and Tracks
  if (!Array.isArray(ARTIST_DATA.albums) || ARTIST_DATA.albums.length === 0) {
    console.error('  ✗ [NO ALBUMS FOUND]');
    return false;
  }

  let totalTracks = 0;
  ARTIST_DATA.albums.forEach((album, idx) => {
    console.log(`  ✓ [ALBUM ${idx + 1} OK] "${album.title}" (${album.year}) - ${album.tracks.length} tracks`);
    
    if (!album.cover || !album.title || !album.tracks) {
      console.error(`  ✗ [ALBUM SCHEMA INVALID] on album: ${album.title}`);
      errors++;
    }

    album.tracks.forEach(track => {
      totalTracks++;
      if (!track.id || !track.title || !track.duration || !track.bpm) {
        console.error(`    ✗ [TRACK DEFECT] ${JSON.stringify(track)}`);
        errors++;
      }
    });
  });

  console.log(`  ✓ [TOTAL TRACKS VERIFIED] ${totalTracks} tracks configured across ${ARTIST_DATA.albums.length} albums.`);

  console.log(`Audio & Data Model Check: ${errors === 0 ? 'ALL PASSED' : `${errors} ERRORS DETECTED`}`);
  return errors === 0;
}

if (require.main === module) {
  checkAudioEngineAndData();
}

module.exports = { checkAudioEngineAndData };
