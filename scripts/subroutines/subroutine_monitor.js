/**
 * Subroutine: Real-Time Site & Asset Monitor
 * Monitors uptime, file modifications, and resource health.
 */

const { runUpgradeSubroutine } = require('./subroutine_upgrade');
const { runDebugSubroutine } = require('./subroutine_debug');

function runMonitoringCycle() {
  console.log(`\n========================================================`);
  console.log(`[Site Monitor] Health Check Cycle: ${new Date().toISOString()}`);
  console.log(`========================================================`);

  const upgradeOk = runUpgradeSubroutine();
  const debugOk = runDebugSubroutine();

  if (upgradeOk && debugOk) {
    console.log('\n>>> SYSTEM STATUS: HEALTHY & FULLY OPERATIONAL <<<');
    return true;
  } else {
    console.warn('\n>>> SYSTEM STATUS: WARNINGS OR ERRORS PRESENT <<<');
    return false;
  }
}

if (require.main === module) {
  runMonitoringCycle();
}

module.exports = { runMonitoringCycle };
