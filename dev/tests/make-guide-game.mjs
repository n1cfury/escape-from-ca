// Pastes every "// add to NAME" example from MODDING.md into a copy of the game: dev/tmp/guide.html
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const at = p => new URL(p, import.meta.url);
let game = readFileSync(at('../../escape-from-ca.html'), 'utf8'), n = 0;
for (const [, name, code] of readFileSync(at('../MODDING.md'), 'utf8').matchAll(/```js\n\/\/ add to (\w+)\n([\s\S]*?)```/g)) {
  const re = new RegExp(`^const ${name} = [\\[{]`, 'm'); if (!re.test(game)) throw new Error('no ' + name);
  game = game.replace(re, m => m + '\n' + code); n++;
}
mkdirSync(at('../tmp'), { recursive: true }); writeFileSync(at('../tmp/guide.html'), game); console.log(n + ' examples added');
