#!/usr/bin/env node
import {cp, mkdir, readdir, stat} from 'node:fs/promises';
import {homedir} from 'node:os';
import {join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {parseArgs} from 'node:util';

const source = fileURLToPath(new URL('../.agents/skills/baft-ui', import.meta.url));
const usage = `Usage: node scripts/install-agent-skill.mjs --project <app-directory>
       node scripts/install-agent-skill.mjs --user
       node scripts/install-agent-skill.mjs --skills-dir <agent-skills-directory>

Installs the Baft UI skill only, without app source or npm dependencies.
Choose exactly one destination. An existing baft-ui skill is never overwritten.`;

async function install() {
  const {values: options} = parseArgs({options: {
    project: {type: 'string'}, user: {type: 'boolean'}, 'skills-dir': {type: 'string'}, help: {type: 'boolean'},
  }});
  if (options.help) return console.log(usage);

  const selected = [options.project, options.user, options['skills-dir']].filter(value => value !== undefined);
  if (selected.length !== 1 || selected[0] === '') throw new Error(usage);

  let skillsRoot;
  if (options.user) {
    skillsRoot = join(homedir(), '.agents', 'skills');
  } else if (options.project !== undefined) {
    const project = resolve(options.project);
    if (!(await stat(project)).isDirectory()) throw new Error(`Not a project directory: ${project}`);
    skillsRoot = join(project, '.agents', 'skills');
  } else {
    skillsRoot = resolve(options['skills-dir']);
  }

  const target = join(skillsRoot, 'baft-ui');
  if (!(await stat(join(source, 'SKILL.md'))).isFile()) throw new Error(`Skill source not found: ${source}`);
  await mkdir(skillsRoot, {recursive: true});
  try {
    await mkdir(target);
  } catch (error) {
    if (error.code === 'EEXIST') throw new Error(`Already exists; not overwritten: ${target}`);
    throw error;
  }

  try {
    const entries = await readdir(source);
    // Publish the discovery manifest only after its supporting files have copied.
    for (const entry of [...entries.filter(name => name !== 'SKILL.md'), 'SKILL.md']) {
      await cp(join(source, entry), join(target, entry), {recursive: true, force: false, errorOnExist: true});
    }
  } catch (error) {
    throw new Error(`Copy to ${target} did not finish: ${error.message}. Review the partial directory before retrying.`);
  }
  console.log(`Installed Baft UI skill: ${join(target, 'SKILL.md')}`);
}

try {
  await install();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
