// Family Style Funnies — reusable episode engine.
// Turns script.json + timings.json (from WhisperX) into a timeline, then works out, for any moment,
// where everyone stands, how they pose, whose mouth is moving, where the camera looks, and what the captions say.
import React, {createContext, useContext} from 'react';
import {Audio as RemotionAudio} from 'remotion';
import {Jean, Cee, Trader, Gateman, Tobi, Ada, Expr, K} from '../characters/characters';

export const FPS = 30;
export type Who = 'Jean' | 'Cee' | 'Trader' | 'Gateman' | 'Tobi' | 'Ada';

// Wrap an episode in <Clean.Provider value> to reuse its pictures elsewhere (the trailer) without sound, captions or labels.
export const Clean = createContext(false);
export const Audio: typeof RemotionAudio = ((props: any) => (useContext(Clean) ? null : <RemotionAudio {...props} />)) as any;
export type Word = {w: string; s: number; e: number};
export type Line = {n: number; who: Who; place: string; text: string; file: string; start: number; end: number; words: Word[]; clip: number};
export type Scene = {place: string; start: number; end: number};
export type CastState = {x: number; pose: string; expr: Expr; look: number; flip?: boolean; hidden?: boolean};
export type Cam = {z: number; fx: number; fy?: number};
export type At = {line: number; word?: string; occ?: number; edge?: 'start' | 'end'; offset?: number};
export type Beat = {at?: string | number; occ?: number; cast?: Partial<Record<Who, Partial<CastState>>>; cam?: Cam | 'wide'};
export type Timeline = {lines: Line[]; scenes: Scene[]; duration: number; titleStart: number; titleEnd: number; endCardStart: number};

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9']/g, '');

// `cold`: how many opening lines play before the title card. `trim`: cut the silence at both ends of every voice clip
// (each line then has `clip`, the seconds to skip at the start of its mp3; `keepHead` on a line keeps a laugh or gasp before the first word).
export function buildTimeline(script: any[], timings: any[], o: {title: number; establish: number; gap: number; endHold: number; endCard: number; cold?: number; trim?: boolean} = {title: 3, establish: 1.0, gap: 0.3, endHold: 0.8, endCard: 5}): Timeline {
	const cold = o.cold ?? 0;
	let t = cold ? 0 : o.title;
	let titleStart = 0, titleEnd = o.title;
	const lines: Line[] = [];
	const scenes: Scene[] = [];
	script.forEach((l: any, i: number) => {
		const tm = timings.find((x: any) => x.n === l.n);
		const afterTitle = cold > 0 && i === cold;
		if (afterTitle) {
			titleStart = t;
			titleEnd = t = t + o.title;
		}
		if (i === 0 || script[i - 1].place !== l.place) {
			const from = afterTitle ? t - 0.3 : t; // the new place is already there when the title fades
			if (scenes.length) scenes[scenes.length - 1].end = from;
			scenes.push({place: l.place, start: from, end: 0});
			if (i >= cold) t += l.establish ?? o.establish;
		}
		const spoken = tm.words.filter((w: any) => w.s >= 0);
		const clip = o.trim && !l.keepHead ? Math.max(0, spoken[0].s - 0.08) : 0;
		const dur = (o.trim ? Math.min(tm.dur, spoken[spoken.length - 1].e + 0.18) : tm.dur) - clip;
		const start = t;
		lines.push({n: l.n, who: l.who, place: l.place, text: l.text, file: tm.file, start, end: start + dur, clip, words: spoken.map((w: any) => ({w: w.w, s: start - clip + w.s, e: start - clip + w.e}))});
		t = start + dur + (l.pause ?? o.gap);
	});
	const endCardStart = t + o.endHold;
	scenes[scenes.length - 1].end = endCardStart;
	return {lines, scenes, duration: endCardStart + o.endCard, titleStart, titleEnd, endCardStart};
}

// Absolute time (seconds) of a word in a line, e.g. at(tl, {line: 4, word: 'handbag'}).
export function at(tl: Timeline, a: At): number {
	const l = tl.lines.find((x) => x.n === a.line);
	if (!l) throw new Error('no line ' + a.line);
	let t = a.edge === 'end' ? l.end : l.start;
	if (a.word) {
		const hits = l.words.filter((w) => norm(w.w) === norm(a.word));
		const w = hits[(a.occ ?? 1) - 1];
		if (!w) throw new Error(`word "${a.word}" not in line ${a.line}`);
		t = a.edge === 'end' ? w.e : w.s;
	}
	return t + (a.offset ?? 0);
}

export const currentLine = (tl: Timeline, t: number) => {
	let cur: Line | null = null;
	for (const l of tl.lines) if (t >= l.start - 0.05) cur = l;
	return cur;
};
export const currentScene = (tl: Timeline, t: number) => tl.scenes.find((s) => t >= s.start && t < s.end) ?? tl.scenes[tl.scenes.length - 1];

const ease = (p: number) => (p <= 0 ? 0 : p >= 1 ? 1 : p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);

export type Staging = {
	sceneCast: Record<string, Partial<Record<Who, CastState>>>;
	beats: Record<number, Beat[]>;
	speakerZoom?: number;
};

const beatTime = (tl: Timeline, l: Line, b: Beat) =>
	typeof b.at === 'number' ? l.start + b.at : b.at ? at(tl, {line: l.n, word: b.at, occ: b.occ}) : l.start;

// Where everyone is, how they look, at time t.
export function castAt(tl: Timeline, st: Staging, t: number) {
	const scene = currentScene(tl, t);
	const base = st.sceneCast[scene.place] ?? {};
	const state: Partial<Record<Who, CastState & {fromX?: number; moveT?: number}>> = {};
	for (const w of Object.keys(base) as Who[]) state[w] = {...base[w]};
	for (const l of tl.lines.filter((x) => x.place === scene.place && x.start - 0.05 <= t)) {
		// each new line resets faces and arms to the scene defaults; positions carry on
		for (const w of Object.keys(state) as Who[]) state[w] = {...state[w], pose: base[w]?.pose ?? 'down', expr: base[w]?.expr ?? 'neutral'};
		for (const b of st.beats[l.n] ?? []) {
			const bt = beatTime(tl, l, b);
			if (bt > t) continue;
			for (const [w, ch] of Object.entries(b.cast ?? {}) as [Who, Partial<CastState>][]) {
				const prev = state[w] ?? ({x: 960, pose: 'down', expr: 'neutral', look: 0} as CastState);
				const moving = ch.x !== undefined && ch.x !== prev.x;
				state[w] = {...prev, ...ch, ...(moving ? {fromX: prev.x, moveT: bt} : {})};
			}
		}
	}
	for (const w of Object.keys(state) as Who[]) {
		const s = state[w];
		if (s.fromX !== undefined && s.moveT !== undefined) s.x = s.fromX + (s.x - s.fromX) * ease((t - s.moveT) / 0.7);
	}
	return state as Partial<Record<Who, CastState>>;
}

// Mouth opening for a character at time t (only while one of their words is being said).
export function mouthAt(tl: Timeline, who: Who, t: number) {
	const l = currentLine(tl, t);
	if (!l || l.who !== who) return 0;
	const w = l.words.find((x) => t >= x.s - 0.03 && t <= x.e + 0.02);
	if (!w) return 0;
	return 0.3 + 0.7 * Math.abs(Math.sin((t - w.s) * 15));
}

// Camera: wide when a scene opens, then gently pushes in on whoever is talking, unless a beat says otherwise.
export function camAt(tl: Timeline, st: Staging, t: number, castX: (who: Who, t: number) => number): Cam {
	const keys: {t: number; cam: Cam; cut?: boolean}[] = [];
	const wide: Cam = {z: 1, fx: 960, fy: 540};
	for (const s of tl.scenes) keys.push({t: s.start, cam: wide, cut: true});
	for (const l of tl.lines) {
		const beats = st.beats[l.n] ?? [];
		const first = beats.find((b) => !b.at && b.cam);
		keys.push({t: l.start, cam: first ? (first.cam === 'wide' ? wide : (first.cam as Cam)) : {z: st.speakerZoom ?? 1.12, fx: castX(l.who, l.start + 0.7), fy: 520}});
		for (const b of beats) if (b.cam && b.at) keys.push({t: beatTime(tl, l, b), cam: b.cam === 'wide' ? wide : b.cam});
	}
	keys.sort((a, b) => a.t - b.t);
	let i = -1;
	for (let k = 0; k < keys.length; k++) if (keys[k].t <= t) i = k;
	if (i < 0) return wide;
	const k = keys[i];
	const prev = i > 0 && !k.cut ? keys[i - 1].cam : k.cam;
	const p = ease((t - k.t) / 0.45);
	const z = prev.z + (k.cam.z - prev.z) * p;
	const fx = prev.fx + (k.cam.fx - prev.fx) * p;
	const fy = (prev.fy ?? 540) + ((k.cam.fy ?? 540) - (prev.fy ?? 540)) * p;
	return {z, fx: Math.min(Math.max(fx, 960 / z), 1920 - 960 / z), fy: Math.min(Math.max(fy, 540 / z), 1080 - 540 / z)};
}

export const HEIGHT: Record<Who, number> = {Jean: 560, Cee: 610, Trader: 560, Gateman: 610, Tobi: 520, Ada: 430};
const WIDTH: Record<Who, number> = {Jean: 200 / 400, Cee: 260 / 440, Trader: 220 / 400, Gateman: 240 / 430, Tobi: 200 / 400, Ada: 200 / 400};
const COMP: Record<Who, React.FC<any>> = {Jean, Cee, Trader, Gateman, Tobi, Ada};

// Draws one character standing with feet at y=960, centred on x, breathing gently.
export const Actor: React.FC<{who: Who; s: CastState; mouth: number; t: number; extra?: any; floor?: number}> = ({who, s, mouth, t, extra, floor = 960}) => {
	if (s.hidden) return null;
	const h = HEIGHT[who];
	const w = h * WIDTH[who];
	const breathe = Math.sin(t * 2.2 + who.length) * 3;
	const C = COMP[who];
	return (
		<div style={{position: 'absolute', left: s.x - w / 2, top: floor - h + breathe, width: w, height: h}}>
			<C height={h} pose={s.pose} expr={s.expr} mouth={mouth} look={s.look} flip={s.flip} {...extra} />
		</div>
	);
};

export const NAME_COLOR: Record<Who, string> = {Jean: '#9B85BD', Cee: '#3F8A33', Trader: '#E8762D', Gateman: '#2C3E6B', Tobi: '#D9741A', Ada: '#D45A88'};

// Captions with the word being spoken highlighted.
export const Captions: React.FC<{tl: Timeline; t: number; gap?: number; bottom?: number; maxW?: number}> = ({tl, t, gap = 0.3, bottom = 46, maxW = 1500}) => {
	const clean = useContext(Clean);
	const l = currentLine(tl, t);
	if (clean || !l || t > l.end + gap || t < l.start - 0.05) return null;
	const text = l.text.split(' ');
	let wi = 0;
	return (
		<div style={{position: 'absolute', left: 0, right: 0, bottom, display: 'flex', justifyContent: 'center'}}>
			<div style={{maxWidth: maxW, background: 'rgba(255,255,255,0.96)', border: `5px solid ${K}`, borderRadius: 26, padding: '16px 30px 18px', display: 'flex', gap: 18, alignItems: 'flex-start', boxShadow: '0 8px 0 rgba(0,0,0,.25)'}}>
				<span style={{flexShrink: 0, background: NAME_COLOR[l.who], color: '#fff', fontFamily: 'Fredoka, Arial Rounded MT Bold, sans-serif', fontWeight: 700, fontSize: 34, padding: '4px 16px', borderRadius: 14, border: `3px solid ${K}`, marginTop: 2}}>
					{l.who === 'Gateman' ? 'Mr Bayo' : l.who}
				</span>
				<span style={{fontFamily: 'Nunito, Arial, sans-serif', fontWeight: 800, fontSize: 44, lineHeight: 1.25, color: K}}>
					{text.map((tok, i) => {
						const nw = l.words[wi];
						const isWord = nw && norm(tok) && norm(tok) === norm(nw.w);
						const w = isWord ? l.words[wi++] : null;
						const lit = w ? t >= w.s : false;
						return (
							<span key={i} style={{color: lit ? K : '#9A9AA6'}}>
								{tok}{' '}
							</span>
						);
					})}
				</span>
			</div>
		</div>
	);
};

// A label in the top-left when a new place begins.
export const PlaceLabel: React.FC<{tl: Timeline; t: number; names: Record<string, string>}> = ({tl, t, names}) => {
	const clean = useContext(Clean);
	const s = currentScene(tl, t);
	const p = t - s.start;
	if (clean || !names[s.place] || p < 0 || p > 2.6) return null;
	const slide = p < 0.3 ? (1 - p / 0.3) * -500 : p > 2.3 ? ((p - 2.3) / 0.3) * -500 : 0;
	return (
		<div style={{position: 'absolute', left: 50 + slide, top: 46, background: '#F4D35E', border: `5px solid ${K}`, borderRadius: 18, padding: '10px 28px', fontFamily: 'Fredoka, Arial Rounded MT Bold, sans-serif', fontWeight: 700, fontSize: 46, color: K, boxShadow: '0 6px 0 rgba(0,0,0,.25)'}}>
			{names[s.place] ?? s.place}
		</div>
	);
};

// A cartoon pop-in scale for overlays: 0 → overshoot → 1.
export const popIn = (p: number) => (p <= 0 ? 0 : p >= 1 ? 1 : p < 0.6 ? (p / 0.6) * 1.18 : 1.18 - ((p - 0.6) / 0.4) * 0.18);

// ── Vertical Shorts (1080×1920) ────────────────────────────────────────────
// Puts a normal 1920×1080 stage into a vertical frame: scaled so the stage fills the height,
// and slid sideways so stage x = fx sits in the middle. Draw captions OUTSIDE the frame with
// <Captions tl t bottom={430} maxW={960} /> (clear of the Shorts buttons and caption bar). Keep the cast within ~520 px of each
// other in Shorts staging so both fit; move fx to the speaker for singles.
export const VSCALE = 1920 / 1080;
export const VFrame: React.FC<{fx: number; children: React.ReactNode}> = ({fx, children}) => {
	const half = 1080 / 2 / VSCALE; // visible half-width in stage pixels (~304)
	const cx = Math.max(half, Math.min(1920 - half, fx));
	return (
		<div style={{position: 'absolute', inset: 0, overflow: 'hidden', background: '#000'}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: `translateX(${540 - cx * VSCALE}px) scale(${VSCALE})`}}>{children}</div>
		</div>
	);
};
