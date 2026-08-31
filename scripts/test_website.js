/**
 * Master Test Suite & Verification Subroutine Runner
 * Executes all subroutines: Assets, DOM Integrity, Audio Engine & Research Routines.
 */

const { checkAssets } = require('./subroutine_asset_check');
const { checkDOMIntegrity } = require('./subroutine_dom_integrity');
const { checkAudioEngineAndData } = require('./subroutine_audio_engine');
const { runResearchRoutine } = require('./routine_research_updater');

function runAllSubroutines() {
  console.log('===============================================================');
  console.log('  JABARI NURUDDIN (BARRY THE BINARY) - WEBSITE TEST SUITE');
  console.log('===============================================================');

  const assetResult = checkAssets();
  const domResult = checkDOMIntegrity();
  const audioResult = checkAudioEngineAndData();
  const researchResult = runResearchRoutine();

  console.log('\n===============================================================');
  console.log('                     VERIFICATION SUMMARY                      ');
  console.log('===============================================================');
  console.log(`  Subroutine 1 (Asset Integrity)     : ${assetResult ? '✅ PASSED' : '❌ FAILED'}`);
  console.log(`  Subroutine 2 (DOM & Semantics)     : ${domResult ? '✅ PASSED' : '❌ FAILED'}`);
  console.log(`  Subroutine 3 (Audio & Data Engine) : ${audioResult ? '✅ PASSED' : '❌ FAILED'}`);
  console.log(`  Subroutine 4 (Research Routine)    : ${researchResult ? '✅ PASSED' : '❌ FAILED'}`);
  
  const allPassed = assetResult && domResult && audioResult && researchResult;
  console.log(`\n  OVERALL STATUS: ${allPassed ? '🚀 ALL SYSTEMS FUNCTIONAL & VERIFIED' : '⚠️ ISSUES FOUND'}`);
  console.log('===============================================================\n');

  if (!allPassed) {
    process.exit(1);
  }
}

if (require.main === module) {
  runAllSubroutines();
}

module.exports = { runAllSubroutines };
