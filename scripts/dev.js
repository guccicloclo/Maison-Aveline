const { spawn } = require('child_process');

const processes = [
  spawn('npm', ['run', 'dev:server'], { stdio: 'inherit', shell: true }),
  spawn('npm', ['run', 'dev:client'], { stdio: 'inherit', shell: true })
];

function shutdown(code) {
  for (const childProcess of processes) {
    if (!childProcess.killed) {
      childProcess.kill();
    }
  }
  process.exit(code);
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));

for (const childProcess of processes) {
  childProcess.on('exit', (code) => {
    if (code && code !== 0) {
      shutdown(code);
    }
  });
}
