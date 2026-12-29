import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const isWindows = process.platform === 'win32';
const npmCmd = isWindows ? 'npm.cmd' : 'npm';

const apiProcess = spawn(process.execPath, [path.join(__dirname, 'index.mjs')], {
  cwd: rootDir,
  stdio: 'inherit',
});

const viteProcess = spawn(npmCmd, ['run', 'dev'], {
  cwd: rootDir,
  stdio: 'inherit',
  shell: isWindows,
});

function cleanup() {
  if (!apiProcess.killed) apiProcess.kill();
  if (!viteProcess.killed) viteProcess.kill();
}

process.on('SIGINT', () => {
  cleanup();
  process.exit(0);
});

process.on('SIGTERM', () => {
  cleanup();
  process.exit(0);
});

apiProcess.on('exit', (code) => {
  if (code && code !== 0) {
    cleanup();
    process.exit(code);
  }
});

viteProcess.on('exit', (code) => {
  if (code && code !== 0) {
    cleanup();
    process.exit(code);
  }
});
