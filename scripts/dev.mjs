import getPort from 'get-port';
import { spawn } from 'child_process';
import fs from 'fs';

async function startDev() {
  const port = await getPort();
  const frontend = process.env.DRIFT_FRONTEND || 'OSD';

  console.log(`\n🚀 Starting Tauri with frontend [${frontend}] on random port: ${port}\n`);

  process.env.VITE_PORT = port.toString();
  process.env.DRIFT_FRONTEND = frontend;

  const tempConfigFile = `.tauri-port-${port}.json`;
  fs.writeFileSync(
    tempConfigFile,
    JSON.stringify({
      build: {
        devUrl: `http://localhost:${port}`,
        beforeDevCommand: `npm run dev --prefix frontends/${frontend} -- --port ${port} --strictPort`
      }
    })
  );

  const isWindows = process.platform === 'win32';

  const tauriProcess = spawn(
    isWindows ? 'npx.cmd' : 'npx',
    ['tauri', 'dev', '--config', tempConfigFile],
    {
      env: process.env,
      stdio: 'inherit',
      shell: isWindows
    }
  );

  const cleanup = () => {
    try {
      fs.unlinkSync(tempConfigFile);
    } catch (e) {}
  };

  tauriProcess.on('close', (code) => {
    cleanup();
    process.exit(code ?? 0);
  });

  process.on('SIGINT', () => {
    cleanup();
    tauriProcess.kill('SIGINT');
    process.exit(0);
  });
}

startDev();