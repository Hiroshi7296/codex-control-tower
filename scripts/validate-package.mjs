import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const required = [
  '.gitignore',
  'LICENSE',
  'README.md',
  'README.zh-CN.md',
  'README.ja.md',
  'skills/codex-control-tower/SKILL.md',
  'THIRD_PARTY_NOTICES.md',
  'skills/codex-control-tower/assets/control-tower-benefits.svg',
  'skills/handoff/SKILL.md',
  'skills/codex-control-tower/references/thread-capabilities.md',
  'scripts/install.sh',
];
const errors = [];

for (const file of required) {
  if (!fs.existsSync(path.join(root, file))) errors.push(`Missing required file: ${file}`);
}

const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const skill = read('skills/codex-control-tower/SKILL.md');
const handoff = read('skills/handoff/SKILL.md');
const english = read('README.md');
const translations = ['README.md', 'README.zh-CN.md', 'README.ja.md'];
const languageNav = '[English](README.md) | [中文](README.zh-CN.md) | [日本語](README.ja.md)';

if (!/^---\nname: codex-control-tower\n/m.test(skill)) errors.push('skills/codex-control-tower/SKILL.md has invalid name metadata.');
if (!/version: 1\.6\.0/.test(skill)) errors.push('skills/codex-control-tower/SKILL.md is missing version 1.6.0 metadata.');
if (!/^---\nname: handoff\n/m.test(handoff)) errors.push('skills/handoff/SKILL.md has invalid name metadata.');
if (/(argument-hint|disable-model-invocation)/.test(handoff)) errors.push('handoff contains unsupported Codex front matter.');
for (const marker of ['## Compact transfer contract', '<focus>', '<facts>', '<decisions>', '<next>', '<blocker>', '<ask>', '<skills>']) {
  if (!handoff.includes(marker)) errors.push(`handoff is missing ${marker}.`);
}
if (!english.includes('MIT License') || !english.includes('Matt Pocock')) errors.push('README is missing license or attribution text.');
if (skill.includes('thread-control-tower') || skill.includes('codex-thread-control-tower')) errors.push('SKILL.md contains an obsolete identifier.');
for (const heading of ['## Cost-weighted delegation gate', '## Diagnosis delivery gate', '## Precision writing contract', '## Context brief', '## Active task tree', '## Review queue', '## Pull progress: coverage scan, then focused review', '## Acceptance capsules', '## Escalate blockers before any closure', '## Recover after compression or a controller change']) {
  if (!skill.includes(heading)) errors.push(`SKILL.md is missing ${heading}.`);
}

for (const file of translations) {
  const content = read(file);
  if (!content.includes(languageNav)) errors.push(`${file} is missing the language navigation.`);
  if (!content.includes('1.6.0')) errors.push(`${file} is missing the current version.`);
  if (!content.includes('https://github.com/Hiroshi7296/codex-control-tower')) errors.push(`${file} is missing the canonical repository URL.`);
}

const publishedTextFiles = [
  'README.md', 'README.zh-CN.md', 'README.ja.md', 'skills/codex-control-tower/SKILL.md', 'THIRD_PARTY_NOTICES.md',
  'skills/handoff/SKILL.md', 'skills/codex-control-tower/references/thread-capabilities.md', 'CONTRIBUTING.md', 'SECURITY.md',
];
for (const file of publishedTextFiles) {
  if (fs.existsSync(path.join(root, file)) && /\/Users\/|\/private\/tmp\//.test(read(file))) {
    errors.push(`${file} contains a machine-specific path.`);
  }
}

if (errors.length) {
  console.error('Package validation failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('Package validation passed.');
