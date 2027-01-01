import { constants, copyFileSync, cpSync, lstatSync, mkdirSync, realpathSync, renameSync } from 'node:fs';
import { isAbsolute, join, relative, sep } from 'node:path';

const files = ['CLAUDE.md', 'README.md', 'TASKS.md', 'CONTEXT.md'];
const entries = [...files, 'docs'];

function pathInfo(path) {
  return lstatSync(path, { throwIfNoEntry: false });
}

function isWithin(parent, path) {
  const rest = relative(parent, path);
  return rest === '' || (rest !== '..' && !rest.startsWith(`..${sep}`) && !isAbsolute(rest));
}

function makeBackup(project) {
  const first = join(project, 'myidea');
  try {
    mkdirSync(first);
    return first;
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
    if (!pathInfo(first)?.isDirectory()) {
      throw new Error('myidea が通常のフォルダではありません。現在のファイルを残したまま確認してください。');
    }
  }

  for (let number = 2; ; number++) {
    const backup = join(first, `backup-${number}`);
    try {
      mkdirSync(backup);
      return backup;
    } catch (error) {
      if (error.code !== 'EEXIST') throw error;
    }
  }
}

try {
  if (process.argv.length !== 3) {
    throw new Error('展開した見本の homework フォルダを引数に指定してください。');
  }
  const project = realpathSync(process.cwd());
  const source = realpathSync(process.argv[2]);
  if (!pathInfo(join(project, '.git'))) {
    throw new Error('ターミナルで myapp リポジトリの直下を開いてください。');
  }
  if (isWithin(project, source) || isWithin(source, project)) {
    throw new Error('見本は myapp の外の別フォルダに展開してください。');
  }

  const adr = join(source, 'docs', 'adr');
  const adrFiles = ['0001-store-in-browser.md', '0002-last-seven-days.md'];
  const requiredFiles = [...files.map((file) => join(source, file)), ...adrFiles.map((file) => join(adr, file))];
  if (!pathInfo(join(source, 'docs'))?.isDirectory() || !pathInfo(adr)?.isDirectory()
      || requiredFiles.some((file) => !pathInfo(file)?.isFile())) {
    throw new Error('見本が揃っていません。ZIPを展開し直し、homework の中身を確認してください。');
  }

  const current = entries.filter((entry) => pathInfo(join(project, entry)));
  if (current.length > 0) {
    const backup = makeBackup(project);
    console.log(`今回の退避先 ${relative(project, backup)}`);
    for (const entry of current) {
      renameSync(join(project, entry), join(backup, entry));
    }
  }

  for (const file of files) {
    copyFileSync(join(source, file), join(project, file), constants.COPYFILE_EXCL);
  }
  cpSync(join(source, 'docs'), join(project, 'docs'), { recursive: true, force: false, errorOnExist: true });
  console.log('CLAUDE.md、README.md、TASKS.md、CONTEXT.md、docs/adr/ を写しました。');
} catch (error) {
  console.error(error.message);
  console.error('途中で止まった場合は、作業中のファイルと表示された退避先を確認してください。');
  process.exitCode = 1;
}
