#!/usr/bin/env node
// Deliberate snapshots only. No branch lookup, installer, hooks or in-place updates.
import { createHash } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const vendorRoot = fileURLToPath(new URL('../vendor/design-skills/', import.meta.url));
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');
const readJson = async (file) => JSON.parse(await fs.readFile(file, 'utf8'));

function safeRelative(value) {
  if (typeof value !== 'string' || !value || value.includes('\\') || value.includes(':') ||
      value.split('/').some((part) => !part || part === '.' || part === '..')) {
    throw new Error(`Unsafe relative path: ${value}`);
  }
  return value;
}

async function rejectLinks(root, relative) {
  let target = root;
  for (const part of ['', ...relative.split('/')]) {
    target = path.join(target, part);
    const stat = await fs.lstat(target).catch((error) => {
      if (error.code !== 'ENOENT') throw error;
      return null;
    });
    if (stat?.isSymbolicLink()) throw new Error(`Symlink not allowed: ${target}`);
  }
}

function validateSources(sources) {
  const destinations = new Set();
  if (!sources.upstreams || !Object.keys(sources.upstreams).length) throw new Error('Empty sources');
  for (const [name, source] of Object.entries(sources.upstreams)) {
    if (!/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/.test(source.repo) ||
        !/^[a-f0-9]{40}$/.test(source.commit)) throw new Error(`Unpinned source: ${name}`);
    safeRelative(source.destination);
    if (source.destination.includes('/') || destinations.has(source.destination.toLowerCase())) {
      throw new Error(`Duplicate or nested destination: ${source.destination}`);
    }
    destinations.add(source.destination.toLowerCase());
    if (!source.files?.includes('LICENSE')) throw new Error(`Missing LICENSE: ${name}`);
    if (source.notice && !source.files.includes(source.notice)) throw new Error(`Missing NOTICE: ${name}`);
    const files = new Set();
    for (const file of source.files) {
      safeRelative(file);
      if (files.has(file.toLowerCase())) throw new Error(`Duplicate path: ${file}`);
      files.add(file.toLowerCase());
    }
  }
}

async function listFiles(root, prefix = '') {
  const result = [];
  for (const entry of await fs.readdir(path.join(root, prefix), { withFileTypes: true })) {
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isSymbolicLink()) throw new Error(`Symlink not allowed: ${relative}`);
    if (entry.isDirectory()) result.push(...await listFiles(root, relative));
    else result.push(relative);
  }
  return result.sort();
}

export async function verify(root = vendorRoot, { compareSources = true } = {}) {
  const sources = await readJson(path.join(root, 'sources.json'));
  const lock = await readJson(path.join(root, 'upstreams.lock.json'));
  validateSources(sources);
  if (compareSources && JSON.stringify(Object.keys(sources.upstreams).sort()) !==
      JSON.stringify(Object.keys(lock.upstreams).sort())) throw new Error('Source/lock upstream mismatch');
  const permitted = new Set(['README.md', 'sources.json', 'upstreams.lock.json', ...Object.values(lock.upstreams).map((entry) => entry.destination)]);
  for (const entry of await fs.readdir(root)) {
    if (!permitted.has(entry)) throw new Error(`Unexpected snapshot entry: ${entry}`);
  }
  let count = 0;
  for (const [name, entry] of Object.entries(lock.upstreams)) {
    safeRelative(entry.destination);
    if (entry.destination.includes('/')) throw new Error('Nested lock destination');
    const source = sources.upstreams[name];
    if (compareSources) {
      for (const key of ['repo', 'commit', 'commitDate', 'license', 'destination']) {
        if (source?.[key] !== entry[key]) throw new Error(`Source/lock mismatch: ${name}.${key}`);
      }
      if (JSON.stringify([...source.files].sort()) !== JSON.stringify(Object.keys(entry.files).sort())) {
        throw new Error(`Source/lock file mismatch: ${name}`);
      }
    }
    await rejectLinks(root, entry.destination);
    const dir = path.join(root, entry.destination);
    if (JSON.stringify(await listFiles(dir)) !== JSON.stringify(Object.keys(entry.files).sort())) {
      throw new Error(`Unexpected or missing files: ${name}`);
    }
    for (const [file, expected] of Object.entries(entry.files)) {
      safeRelative(file);
      const bytes = await fs.readFile(path.join(dir, file));
      if (bytes.length !== expected.bytes || hash(bytes) !== expected.sha256) {
        throw new Error(`Integrity mismatch: ${name}/${file}`);
      }
      count++;
    }
  }
  if (!count) throw new Error('Empty lock');
  return count;
}

export async function snapshot(root = vendorRoot, output = root, request = fetch) {
  const sources = await readJson(path.join(root, 'sources.json'));
  validateSources(sources);
  await rejectLinks(output, 'upstreams.lock.json');
  if (await fs.stat(path.join(output, 'upstreams.lock.json')).catch(() => null)) {
    // A changed recipe is expected, but never bless locally edited originals.
    await verify(output, { compareSources: false });
  }
  const pending = [];
  const lock = { generatedFrom: 'sources.json', capturedAt: new Date().toISOString(), upstreams: {} };
  for (const [name, source] of Object.entries(sources.upstreams)) {
    const repo = source.repo.slice('https://github.com/'.length);
    const response = await request(`https://api.github.com/repos/${repo}/git/trees/${source.commit}?recursive=1`);
    if (!response.ok) throw new Error(`Tree request failed: ${name} (${response.status})`);
    const tree = await response.json();
    if (tree.truncated) throw new Error(`Truncated tree: ${name}`);
    const files = {};
    for (const file of source.files) {
      const blob = tree.tree.find((item) => item.path === file && item.type === 'blob');
      if (!blob || blob.mode === '120000') throw new Error(`Missing/linked upstream file: ${name}/${file}`);
      const res = await request(`https://raw.githubusercontent.com/${repo}/${source.commit}/${file}`);
      if (!res.ok) throw new Error(`Download failed: ${name}/${file} (${res.status})`);
      const bytes = Buffer.from(await res.arrayBuffer());
      const gitBlob = createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex');
      if (bytes.length !== blob.size || gitBlob !== blob.sha) throw new Error(`Upstream blob mismatch: ${file}`);
      const relative = `${source.destination}/${file}`;
      await rejectLinks(output, relative);
      const existing = await fs.readFile(path.join(output, relative)).catch((error) => {
        if (error.code !== 'ENOENT') throw error;
        return null;
      });
      if (existing && !existing.equals(bytes)) {
        throw new Error(`Refusing overwrite: ${relative}. Use fetch --output=<new-directory> and review the candidate.`);
      }
      files[file] = { sha256: hash(bytes), bytes: bytes.length, gitBlob };
      if (!existing) pending.push({ relative, bytes });
    }
    lock.upstreams[name] = Object.fromEntries(['repo', 'commit', 'commitDate', 'license', 'destination'].map((key) => [key, source[key]]));
    lock.upstreams[name].files = files;
  }
  // Downloads and integrity checks finish before writing any original. Existing bytes are never overwritten.
  for (const entry of Object.values(lock.upstreams)) {
    const directory = path.join(output, entry.destination);
    if (await fs.stat(directory).catch(() => null)) {
      const extras = (await listFiles(directory)).filter((file) => !Object.hasOwn(entry.files, file));
      if (extras.length) throw new Error(`Files would be orphaned: ${extras.join(', ')}. Use a new output directory.`);
    }
  }
  if (await fs.stat(output).catch(() => null)) {
    const permitted = new Set(['README.md', 'sources.json', 'upstreams.lock.json', ...Object.values(lock.upstreams).map((entry) => entry.destination)]);
    for (const entry of await fs.readdir(output)) {
      if (!permitted.has(entry)) throw new Error(`Unexpected output entry: ${entry}. Use a new output directory.`);
    }
  }
  await fs.mkdir(output, { recursive: true });
  if (path.resolve(root) !== path.resolve(output)) {
    await fs.writeFile(path.join(output, 'sources.json'), `${JSON.stringify(sources, null, 2)}\n`, { flag: 'wx' });
  }
  for (const { relative, bytes } of pending) {
    await fs.mkdir(path.dirname(path.join(output, relative)), { recursive: true });
    await fs.writeFile(path.join(output, relative), bytes, { flag: 'wx' });
  }
  const temporary = path.join(output, 'upstreams.lock.json.tmp');
  await fs.writeFile(temporary, `${JSON.stringify(lock, null, 2)}\n`, { flag: 'wx' });
  await fs.rename(temporary, path.join(output, 'upstreams.lock.json'));
  return verify(output);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const [command, ...args] = process.argv.slice(2);
    const options = {};
    for (const arg of args) {
      const match = arg.match(/^--(root|output)=(.+)$/);
      if (!match || options[match[1]]) throw new Error(`Unknown/duplicate argument: ${arg}`);
      options[match[1]] = path.resolve(match[2]);
    }
    const root = options.root || vendorRoot;
    if (command !== 'fetch' && command !== 'verify') throw new Error('Use fetch [--output=<candidate>] or verify [--root=<snapshot>]');
    if (command === 'verify' && options.output) throw new Error('verify does not write output');
    const count = command === 'fetch' ? await snapshot(root, options.output || root) : await verify(root);
    console.log(`design-upstreams: ${count} files verified, 0 deviations`);
  } catch (error) {
    console.error(`design-upstreams: ${error.message}`);
    process.exitCode = 1;
  }
}
