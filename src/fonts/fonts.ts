// House fonts, served from public/fonts (Chrome here cannot reach Google Fonts directly).
import {continueRender, delayRender, staticFile} from 'remotion';
const FONTS: [string, string, string][] = [
	['Fredoka', '600', 'fonts/Fredoka-600.ttf'],
	['Fredoka', '700', 'fonts/Fredoka-700.ttf'],
	['Nunito', '800', 'fonts/Nunito-800.ttf'],
];
let started = false;
export function loadHouseFonts() {
	if (started || typeof document === 'undefined') return;
	started = true;
	const h = delayRender('house fonts');
	Promise.all(FONTS.map(([fam, w, f]) => new FontFace(fam, `url(${staticFile(f)})`, {weight: w}).load().then((ff) => (document as any).fonts.add(ff))))
		.then(() => continueRender(h))
		.catch((e) => { console.error(e); continueRender(h); });
}
