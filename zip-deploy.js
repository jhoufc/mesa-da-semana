const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const PROJECT_NAME = 'mesa-da-semana';
const tmpDir = path.join(require('os').tmpdir(), PROJECT_NAME + '-deploy');

fs.rmSync(tmpDir, { recursive: true, force: true });
fs.mkdirSync(path.join(tmpDir, 'backend'), { recursive: true });
fs.mkdirSync(path.join(tmpDir, 'frontend'), { recursive: true });

for (const f of ['squarecloud.app', 'package.json', 'start.js', '.env']) {
  if (fs.existsSync(f)) fs.copyFileSync(f, path.join(tmpDir, f));
}

fs.copyFileSync('backend/package.json', path.join(tmpDir, 'backend/package.json'));
copyDirSync('backend/src', path.join(tmpDir, 'backend/src'));

const frontendDist = path.join('frontend', 'dist');
if (fs.existsSync(frontendDist)) {
  copyDirSync(frontendDist, path.join(tmpDir, 'frontend/public'));
} else {
  console.warn('AVISO: frontend/dist não encontrado. Rode "npm run build" no frontend primeiro.');
}

const zipPath = path.resolve('release', PROJECT_NAME + '-current.zip');
const releaseDir = path.dirname(zipPath);
if (!fs.existsSync(releaseDir)) fs.mkdirSync(releaseDir, { recursive: true });
try { fs.unlinkSync(zipPath); } catch {}
execSync(`jar -cfM "${zipPath}" .`, { cwd: tmpDir, stdio: 'inherit' });

const stats = fs.statSync(zipPath);
console.log(`ZIP criado: ${(stats.size / 1024).toFixed(0)} KB - ${zipPath}`);

fs.rmSync(tmpDir, { recursive: true, force: true });

function copyDirSync(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDirSync(srcPath, destPath);
    else fs.copyFileSync(srcPath, destPath);
  }
}
