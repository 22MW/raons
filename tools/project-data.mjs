#!/usr/bin/env node
import path from 'node:path';
import { realpath } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { ProjectDataError } from '../sistema-lmb/contratos/registros-proyecto.mjs';
import { readProject, resumeProject, selectProfiles } from '../sistema-lmb/operaciones/lectura-proyecto.mjs';
import { recoverProject } from '../sistema-lmb/operaciones/escritura-proyecto.mjs';
import { publicResume } from '../sistema-lmb/operaciones/privacidad.mjs';

export async function run(args) {
  const [command, ...flags] = args;
  const options = {};
  const booleans = ['--all', '--include-archived', '--include-sensitive'];
  const valued = ['--workspace', '--project', '--revision', '--group', '--id'];
  for (let index = 0; index < flags.length; index++) {
    const flag = flags[index];
    if ((!booleans.includes(flag) && !valued.includes(flag)) || Object.hasOwn(options, flag)) {
      throw new ProjectDataError('usage_error', 'Unknown or repeated option.');
    }
    if (booleans.includes(flag)) options[flag] = true;
    else {
      const value = flags[++index];
      if (!value || value.startsWith('--')) throw new ProjectDataError('usage_error', 'An option value is missing.');
      options[flag] = value;
    }
  }
  const selectors = ['--all', '--group', '--id'].filter((flag) => Object.hasOwn(options, flag));
  if (!['validate', 'resume', 'profiles', 'recover'].includes(command) || !options['--workspace'] || !options['--project'] ||
      (command === 'recover' && options['--revision']) ||
      (command !== 'resume' && options['--include-sensitive']) ||
      (command === 'profiles' ? selectors.length !== 1 : selectors.length > 0 || options['--include-archived'])) {
    throw new ProjectDataError('usage_error',
      'Use validate|resume|profiles|recover --workspace ABSOLUTE_PATH --project ID; profiles requires --all|--group ID|--id ID; resume accepts --include-sensitive only as an explicit local opt-in.');
  }
  if (command === 'recover') return recoverProject({ workspace: options['--workspace'], projectId: options['--project'] });
  const snapshot = await readProject({ workspace: options['--workspace'], projectId: options['--project'],
    expectedRevision: options['--revision'] });
  if (command === 'resume') {
    const resumed = resumeProject(snapshot);
    return options['--include-sensitive'] ? resumed : publicResume(resumed);
  }
  if (command === 'profiles') {
    const selection = options['--id'] ? { type: 'one', value: options['--id'] } :
      options['--group'] ? { type: 'group', value: options['--group'] } : { type: 'all' };
    return { projectId: snapshot.projectId, revision: snapshot.revision, recordHashes: snapshot.recordHashes,
      profiles: selectProfiles(snapshot, selection, { includeArchived: Boolean(options['--include-archived']) }) };
  }
  return { valid: true, projectId: snapshot.projectId, revision: snapshot.revision,
    contextVersion: snapshot.context.version, profilesAvailable: snapshot.profilesAvailable,
    profileCount: snapshot.profilesAvailable ? snapshot.profiles.length : null };
}

const entry = process.argv[1] ? await realpath(path.resolve(process.argv[1])).catch(() => null) : null;
if (entry === await realpath(fileURLToPath(import.meta.url))) {
  try { console.log(JSON.stringify(await run(process.argv.slice(2)), null, 2)); }
  catch (error) {
    const known = error instanceof ProjectDataError;
    console.error(JSON.stringify({ error: known ? error.code : 'internal_error',
      message: known ? error.message : 'Unexpected project data error.', ...(error.field ? { field: error.field } : {}) }));
    process.exitCode = 1;
  }
}
