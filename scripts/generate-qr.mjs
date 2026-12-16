import QRCode from 'qrcode';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const url = process.argv[2];
if (!url) { console.error('❌  URL manquante. Usage : npm run qr -- https://votre-nom.netlify.app'); process.exit(1); }
try { new URL(url); } catch { console.error('❌  URL invalide :', url); process.exit(1); }

const outPng = resolve('qr-urbanz.png');
const outSvg = resolve('qr-urbanz.svg');
const options = { errorCorrectionLevel: 'H', margin: 4, color: { dark: '#0A0A0A', light: '#FFFFFF' } };

async function main() {
  await QRCode.toFile(outPng, url, { ...options, type: 'png', width: 1000 });
  const svg = await QRCode.toString(url, { ...options, type: 'svg', width: 1000 });
  writeFileSync(outSvg, svg, 'utf-8');
  console.log('✅ QR code généré :', url);
  console.log('   PNG :', outPng);
  console.log('   SVG :', outSvg);
}
main().catch((err) => { console.error(err); process.exit(1); });
