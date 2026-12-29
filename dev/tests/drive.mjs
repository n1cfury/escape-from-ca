// Opens the game in headless Chrome and runs one test script against it: node drive.mjs ./<test>.mjs
// Everything it writes stays in this game's dev folder.
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const at = rel => fileURLToPath(new URL(rel, import.meta.url));
const SHOTS = at('../screenshots');
const GAME = new URL('../../' + (process.env.GAME || 'escape-from-ca.html'), import.meta.url).href;   // GAME = another file in this folder
const PORT = +(process.env.PORT||9333);
const PROFILE = at('../tmp/chrome-' + PORT);   // deleted again when the test ends
mkdirSync(SHOTS, { recursive: true }); mkdirSync(PROFILE, { recursive: true });
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE}`, '--disable-component-update', '--disable-background-networking', '--window-size=960,540',
  '--autoplay-policy=no-user-gesture-required', '--no-first-run', '--no-default-browser-check', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, id = 0; const pending = new Map(); const logs = [];
async function connect() {
  for (let i = 0; i < 50; i++) {
    try { const r = await fetch(`http://127.0.0.1:${PORT}/json`); const t = (await r.json()).find(x => x.type === 'page'); if (t) return t.webSocketDebuggerUrl; } catch (e) {}
    await sleep(200);
  }
  throw new Error('no chrome');
}
function send(method, params = {}) { return new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); }); }
const wsUrl = await connect();
ws = new WebSocket(wsUrl);
await new Promise(r => ws.onopen = r);
ws.onmessage = ev => { const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(JSON.stringify(m.error))) : p.res(m.result); }
  else if (m.method === 'Runtime.consoleAPICalled') logs.push(`[${m.params.type}] ` + m.params.args.map(a => a.value ?? a.description).join(' '));
  else if (m.method === 'Runtime.exceptionThrown') logs.push('[EXCEPTION] ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
  else if (m.method === 'Log.entryAdded') logs.push(`[log ${m.params.entry.level}] ${m.params.entry.text} ${m.params.entry.url || ''}`);
};
await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 960, height: 540, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: GAME });
await sleep(2500);
const CODES = { ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40, Enter: 13, ' ': 32 };
const H = {
  sleep,
  async down(key) { const code = key.length === 1 ? 'Key' + key.toUpperCase() : key; const kc = CODES[key] ?? key.toUpperCase().charCodeAt(0);
    await send('Input.dispatchKeyEvent', { type: 'keyDown', key: key.length === 1 ? key.toLowerCase() : key, code, windowsVirtualKeyCode: kc }); },
  async up(key) { const code = key.length === 1 ? 'Key' + key.toUpperCase() : key; const kc = CODES[key] ?? key.toUpperCase().charCodeAt(0);
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key: key.length === 1 ? key.toLowerCase() : key, code, windowsVirtualKeyCode: kc }); },
  async tap(key, ms = 60) { await H.down(key); await sleep(ms); await H.up(key); },
  async ev(expr) { const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }); return r.result.value ?? r.exceptionDetails?.text; },
  async shot(name) { const r = await send('Page.captureScreenshot', { format: 'png' }); writeFileSync(`${SHOTS}/${name}.png`, Buffer.from(r.data, 'base64')); },
  logs,
};
for (let i=0;i<80 && !(await H.ev(`!!window.EFCA && EFCA.scene.isActive('Title')`));i++) await sleep(250);
const scen = await import(process.argv[2]);
try { await scen.default(H); } catch (e) { console.log('SCENARIO ERROR', e); }
console.log('--- console ---\n' + logs.join('\n'));
ws.close();
const gone = new Promise(r => chrome.once('exit', r)); chrome.kill(); await Promise.race([gone, sleep(5000)]);
rmSync(PROFILE, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
process.exit(0);
