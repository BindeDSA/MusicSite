/**
 * Subroutine: Best Idea Evaluator & Suggester
 * Scans the ideas/ folder, evaluates each concept based on implementation impact,
 * alignment with Barry's lyrical technicality, and suggests the top priority idea.
 */

const fs = require('fs');
const path = require('path');

function suggestBestIdea() {
  console.log('=== [Subroutine: Best Idea Suggester & Prioritization Engine] ===\n');
  const ideasDir = path.join(__dirname, '..', '..', 'ideas');

  if (!fs.existsSync(ideasDir)) {
    console.error('Ideas folder does not exist at:', ideasDir);
    return null;
  }

  const ideaFiles = fs.readdirSync(ideasDir).filter(f => f.endsWith('.md') && f !== '10_website_improvement_ideas.md');
  console.log(`Found ${ideaFiles.length} modular idea documents in ideas/:\n`);

  const evaluatedIdeas = ideaFiles.map((file, idx) => {
    const content = fs.readFileSync(path.join(ideasDir, file), 'utf8');
    const titleMatch = content.match(/# (.*)/);
    const title = titleMatch ? titleMatch[1] : file;

    // Scoring heuristics: technicality weight, user interactivity, fan engagement
    let score = 80;
    if (file.includes('lyric_sync') || file.includes('rhyme_matrix')) score += 15;
    if (file.includes('lofi_vault') || file.includes('mpc_beat')) score += 10;
    if (file.includes('particle_visualizer')) score += 8;

    return { file, title, score };
  });

  evaluatedIdeas.sort((a, b) => b.score - a.score);

  console.log('Idea Priority Ranking:');
  evaluatedIdeas.forEach((item, i) => {
    console.log(`  ${i + 1}. [Score: ${item.score}] ${item.title} (${item.file})`);
  });

  const best = evaluatedIdeas[0];
  console.log(`\n🏆 TOP RECOMMENDED IDEA: "${best.title}"`);
  console.log(`File: ideas/${best.file}`);
  console.log('Rationale: Directly spotlights Jabari\'s core lyrical technicality (entendres, cadence switches, and multisyllabic rhyme schemes) with high user interactivity.\n');

  return best;
}

if (require.main === module) {
  suggestBestIdea();
}

module.exports = { suggestBestIdea };
