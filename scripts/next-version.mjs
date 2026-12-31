#!/usr/bin/env node
// Works out the next release tag from Conventional Commits since the last vX.Y.Z tag.
//   feat!: / BREAKING CHANGE  -> major
//   feat:                     -> minor
//   anything else             -> patch
// With no previous tag, the version in package.json is used as the first release.
// Prints `tag=vX.Y.Z` and `skip=true|false` (GitHub Actions output format).
import { execFileSync } from 'node:child_process';
import { readFileSync, appendFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export function bump(lastTag, messages, firstVersion) {
  if (!lastTag) return `v${firstVersion}`;
  const [major, minor, patch] = lastTag.replace(/^v/, '').split('.').map(Number);
  const text = messages.join('\n');
  if (/^\w+(\([^)]*\))?!:/m.test(text) || /^BREAKING[ -]CHANGE:/m.test(text)) return `v${major + 1}.0.0`;
  if (/^feat(\([^)]*\))?:/m.test(text)) return `v${major}.${minor + 1}.0`;
  return `v${major}.${minor}.${patch + 1}`;
}

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();

function main() {
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  const lastTag = git('tag', '--list', 'v*.*.*', '--sort=-v:refname').split('\n')[0] || '';
  const range = lastTag ? `${lastTag}..HEAD` : 'HEAD';
  const log = git('log', '--format=%B%x00', range);
  const messages = log.split('\0').map((m) => m.trim()).filter(Boolean);
  const skip = lastTag !== '' && messages.length === 0;
  const tag = bump(lastTag, messages, pkg.version);
  const out = `tag=${tag}\nskip=${skip}\nprevious=${lastTag}\n`;
  process.stdout.write(out);
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, out);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
