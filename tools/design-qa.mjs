#!/usr/bin/env node
// Execute only the pinned, locally installed engine. No npm shim or download fallback.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

export function detectorArgs(input) {
  const [target, ...rest] = input;
  if (!target || target.startsWith('-')) throw new Error('Provide a file, directory or http(s) URL');
  const extra = rest[0] === '--' ? rest.slice(1) : rest;
  if (extra.length && (extra.length !== 2 || extra[0] !== '--viewport' || !/^[1-9]\d{1,4}x[1-9]\d{1,4}$/.test(extra[1]))) {
    throw new Error('Only --viewport WIDTHxHEIGHT is supported; JSON and no-config cannot be overridden');
  }
  return ['detect', '--json', '--no-config', ...extra, target];
}

export function enginePath(platform = process.platform, arch = process.arch) {
  const supported = ['win32-x64', 'linux-x64', 'linux-arm64', 'darwin-x64', 'darwin-arm64'];
  if (!supported.includes(`${platform}-${arch}`)) throw new Error(`Unsupported platform: ${platform}-${arch}`);
  const os = platform === 'win32' ? 'windows' : platform;
  return fileURLToPath(new URL(`./design-qa/node_modules/@impeccable/cli-${os}-${arch}/bin/impeccable${platform === 'win32' ? '.exe' : ''}`, import.meta.url));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const args = detectorArgs(process.argv.slice(2));
    const binary = enginePath();
    if (!existsSync(binary)) {
      console.error('design-qa: engine unavailable. Deliberate local setup: npm ci --prefix tools/design-qa --ignore-scripts');
      process.exitCode = 3;
    } else {
      const installed = JSON.parse(readFileSync(path.join(path.dirname(path.dirname(binary)), 'package.json'), 'utf8'));
      const declared = JSON.parse(readFileSync(new URL('./design-qa/package.json', import.meta.url), 'utf8'));
      if (declared.optionalDependencies[installed.name] !== installed.version) throw new Error('Installed engine differs from declared pin; run npm ci');
      const result = spawnSync(binary, args, { cwd: process.cwd(), stdio: 'inherit', shell: false });
      if (result.error) throw result.error;
      process.exitCode = result.status ?? 1;
    }
  } catch (error) {
    console.error(`design-qa: ${error.message}`);
    process.exitCode = 1;
  }
}
