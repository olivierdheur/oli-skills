#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.join(__dirname, '..');
const WORKSPACE = path.join(ROOT, '..', '..');

// Keep this list aligned with SKILLS_DIRS in scripts/generate-skills-index.js.
const SKILL_SOURCES = [
  { source: 'agents', path: '.agents/skills' },
  { source: 'cursor', path: '.cursor/skills' },
  { source: 'superpowers', path: '.superpowers/skills' },
  { source: 'marketing', path: '.marketing/skills' },
  { source: 'vercel', path: '.vercel-skills/skills' },
  { source: 'seo', path: '.claude-seo/skills' },
  { source: 'agency', path: '.agency/skills' },
  { source: 'mattpocock', path: '.mattpocock/skills' },
  { source: 'jmanico', path: '.jmanico/skills' },
  { source: 'heygen', path: '.heygen/skills' },
  { source: 'higgsfield', path: '.higgsfield/skills' },
  { source: 'taste', path: '.taste/skills' },
  { source: '21st', path: '.21st/skills' },
  { source: 'bradautomates', path: '.bradautomates/skills' },
  { source: 'apify', path: '.apify/skills' },
  { source: 'langchain', path: '.langchain/skills' },
  { source: 'aws', path: '.aws/skills' },
  { source: 'owasp', path: '.owasp/skills' },
  { source: 'phaedra', path: '.phaedra/skills' },
  { source: 'productside', path: '.productside/skills' },
  { source: 'consulting', path: '.consulting/skills' },
  { source: 'strategy', path: '.strategy/skills' },
  { source: 'deallens', path: '.deallens/skills' },
  { source: 'gtm', path: '.gtm/skills' },
  { source: 'finance', path: '.finance/skills' },
  { source: 'analytics', path: '.analytics/skills' },
  { source: 'claude-legal', path: '.claude-legal/skills' },
  { source: 'lq-skills', path: '.lq-skills/skills' },
  { source: 'kevin', path: '.kevin/skills' },
  { source: 'uk-legal', path: '.uk-legal/skills' },
  { source: 'ukummar-legal', path: '.ukummar-legal/skills' },
  { source: 'social-media', path: '.social-media/skills' },
  { source: 'aaron-marketing', path: '.aaron-marketing/skills' },
  { source: 'business-skills', path: '.business-skills/skills' },
  { source: 'pawbytes', path: '.pawbytes/skills' },
  { source: 'affitor', path: '.affitor/skills' },
  { source: 'content-creation', path: '.content-creation/skills' },
  { source: 'copywriting', path: '.copywriting/skills' },
  { source: 'fyp', path: '.fyp/skills' },
  { source: 'gen-media', path: '.gen-media/skills' },
  { source: 'pexo', path: '.pexo/skills' },
  { source: 'comfiest', path: '.comfiest/skills' },
  { source: 'media-skills', path: '.media-skills/skills' },
  { source: 'comfyui-dev', path: '.comfyui-dev/skills' },
  { source: 'amazon-sp', path: '.amazon-sp/skills' },
  { source: 'vibe-seller', path: '.vibe-seller/skills' },
  { source: 'hasdata', path: '.hasdata/skills' },
  { source: 'growth-marketing', path: '.growth-marketing/skills' },
  { source: 'fivetran', path: '.fivetran/skills' },
  { source: 'discovered', path: '.discovered/skills' },
];

console.log('Building oli-skills package...\n');

// Create dist and skills directories
const distDir = path.join(ROOT, 'dist');
const skillsDir = path.join(ROOT, 'skills');

fs.rmSync(distDir, { recursive: true, force: true });
fs.rmSync(skillsDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });
fs.mkdirSync(skillsDir, { recursive: true });

// Copy CLI
fs.copyFileSync(
  path.join(ROOT, 'src', 'cli.js'),
  path.join(distDir, 'cli.js')
);
fs.copyFileSync(
  path.join(ROOT, 'src', 'catalog.js'),
  path.join(distDir, 'catalog.js')
);
console.log('✓ Copied CLI');

// Build skills index and copy skills
const index = { skills: [], sources: {} };

for (const { source, path: srcPath } of SKILL_SOURCES) {
  const fullPath = path.join(WORKSPACE, srcPath);
  
  if (!fs.existsSync(fullPath)) {
    console.log(`⚠ Skipping ${source}: directory not found`);
    continue;
  }

  const destSourceDir = path.join(skillsDir, source);
  fs.mkdirSync(destSourceDir, { recursive: true });

  const skillDirs = fs.readdirSync(fullPath, { withFileTypes: true })
    .filter(d => d.isDirectory())
    .map(d => d.name);

  index.sources[source] = skillDirs.length;

  for (const skillName of skillDirs) {
    const skillPath = path.join(fullPath, skillName);
    const skillFile = path.join(skillPath, 'SKILL.md');
    
    if (!fs.existsSync(skillFile)) continue;

    // Read skill metadata
    const content = fs.readFileSync(skillFile, 'utf-8');
    const descMatch = content.match(/description:\s*["']?([^"'\n]+)["']?/);
    const description = descMatch ? descMatch[1].trim() : '';

    index.skills.push({
      slug: `${source}/${skillName}`,
      name: skillName,
      source,
      description: description.slice(0, 200),
    });

    // Copy skill directory
    fs.cpSync(skillPath, path.join(destSourceDir, skillName), { recursive: true });
  }

  console.log(`✓ Copied ${skillDirs.length} ${source} skills`);
}

// Sort skills alphabetically
index.skills.sort((a, b) => a.name.localeCompare(b.name));

// Write index
fs.writeFileSync(
  path.join(skillsDir, '..', 'skills-index.json'),
  JSON.stringify(index, null, 2)
);
console.log(`\n✓ Created index with ${index.skills.length} skills`);

// Copy index to dist too
fs.copyFileSync(
  path.join(ROOT, 'skills-index.json'),
  path.join(distDir, '..', 'skills-index.json')
);

console.log('\n✓ Build complete!');
console.log(`\nPackage contents:`);
console.log(`  - dist/cli.js`);
console.log(`  - skills/ (${index.skills.length} skills)`);
console.log(`  - skills-index.json`);
