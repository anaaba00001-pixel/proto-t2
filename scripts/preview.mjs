import {readFileSync,writeFileSync} from 'node:fs';
import {hero} from '../components/hero/markup.mjs';
import {directory} from '../components/sections/directory.mjs';
import {guide} from '../components/sections/guide.mjs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const directoryHtml=directory(JSON.parse(read('data/trails.json')),JSON.parse(read('data/saudi.json')),'./public');
writeFileSync(new URL('../index.html',import.meta.url),`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>دَرْب | أطلس الهايكنق السعودي</title><link rel="stylesheet" href="app/globals.css"></head><body><main>${hero.replace('src="/art/', 'src="./public/art/')}${directoryHtml}${guide}</main><footer><b>دَرْب</b><a href="#top">العودة إلى البداية ↑</a></footer><script src="public/terrain.js"></script><script>startTerrain(${read('data/terrain.json')});</script><script src="public/interface.js"></script></body></html>`);
