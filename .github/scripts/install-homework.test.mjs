import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const installer = fileURLToPath(new URL('../../starters/c-habit-tracker/install-homework.mjs', import.meta.url));
const sample = fileURLToPath(new URL('../../starters/c-habit-tracker/homework/', import.meta.url));
const files = ['CLAUDE.md', 'README.md', 'TASKS.md', 'CONTEXT.md', 'docs/adr/0001-store-in-browser.md', 'docs/adr/0002-last-seven-days.md'];

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'vibecoding homework '));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const project = join(root, 'myapp');
  const source = join(root, 'homework');
  mkdirSync(join(project, '.git'), { recursive: true });
  cpSync(sample, source, { recursive: true });
  return { project, source };
}

function install(project, source) {
  return spawnSync(process.execPath, [installer, source], { cwd: project, encoding: 'utf8' });
}

test('見本が揃っているときだけ、直下の宿題を退避して5点を写す', (t) => {
  const { project, source } = fixture(t);
  writeFileSync(join(project, 'README.md'), '自分の仕様');

  const result = install(project, source);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(readFileSync(join(project, 'myidea', 'README.md'), 'utf8'), '自分の仕様');
  for (const file of files) {
    assert.deepEqual(readFileSync(join(project, file)), readFileSync(join(source, file)));
  }
});

test('展開が不完全でも、古い退避と現在の宿題に触れず、取得し直せる', (t) => {
  const { project, source } = fixture(t);
  const previous = join(project, 'myidea');
  mkdirSync(previous);
  writeFileSync(join(previous, 'README.md'), '元の退避');
  writeFileSync(join(project, 'README.md'), '現在の未コミット仕様');
  const missing = files.at(-1);
  rmSync(join(source, missing));

  const failure = install(project, source);
  assert.equal(failure.status, 1);
  assert.match(failure.stderr, /見本が揃っていません/);
  assert.equal(readFileSync(join(project, 'README.md'), 'utf8'), '現在の未コミット仕様');

  cpSync(join(sample, missing), join(source, missing));
  const retry = install(project, source);
  assert.equal(retry.status, 0, retry.stderr);
  assert.equal(readFileSync(join(previous, 'README.md'), 'utf8'), '元の退避');
  assert.equal(readFileSync(join(previous, 'backup-2', 'README.md'), 'utf8'), '現在の未コミット仕様');
});

test('一部の退避が済んだ状態から再試行しても、二つの退避先に残る', (t) => {
  const { project, source } = fixture(t);
  const previous = join(project, 'myidea');
  mkdirSync(join(previous, 'backup-2'), { recursive: true });
  writeFileSync(join(previous, 'README.md'), '元の退避');
  writeFileSync(join(previous, 'backup-2', 'README.md'), '途中まで退避した仕様');
  writeFileSync(join(project, 'TASKS.md'), '直下に残った未コミットのタスク');

  const retry = install(project, source);
  assert.equal(retry.status, 0, retry.stderr);
  assert.equal(readFileSync(join(previous, 'README.md'), 'utf8'), '元の退避');
  assert.equal(readFileSync(join(previous, 'backup-2', 'README.md'), 'utf8'), '途中まで退避した仕様');
  assert.equal(readFileSync(join(previous, 'backup-3', 'TASKS.md'), 'utf8'), '直下に残った未コミットのタスク');
  for (const file of files) {
    assert.deepEqual(readFileSync(join(project, file)), readFileSync(join(source, file)));
  }
});
