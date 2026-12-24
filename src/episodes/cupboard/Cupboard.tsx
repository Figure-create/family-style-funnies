// Remake: "The Cupboard Doors" — Cee leaves every cupboard open; Jean has had enough.
import React from 'react';
import {AbsoluteFill, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {loadHouseFonts} from '../../fonts/fonts';
import script from '../../../episodes/remake-cupboard-doors/script.json';
import timings from '../../../episodes/remake-cupboard-doors/timings.json';
import {Audio, FPS, Who, Staging, Timeline, buildTimeline, at, castAt, mouthAt, camAt, currentScene, Actor, Captions, PlaceLabel, popIn} from '../../engine/engine';
import {Kitchen} from '../../backgrounds/backgrounds';
import {K} from '../../characters/characters';

loadHouseFonts();

const PAUSE: Record<number, number> = {4: 0.5, 6: 0.6, 9: 0.5, 13: 0.5, 16: 0.7, 20: 0.4, 21: 0.5, 22: 1.4};
export const TL: Timeline = buildTimeline(script.map((l: any) => ({...l, pause: PAUSE[l.n]})), timings as any, {title: 3, establish: 1.6, gap: 0.3, endHold: 0.6, endCard: 5});
export const CUPBOARD_FRAMES = Math.ceil(TL.duration * FPS);
const A = (line: number, word?: string, occ?: number, edge?: 'start' | 'end', offset?: number) => at(TL, {line, word, occ, edge, offset});
const PLACES: Record<string, string> = {morning: 'Every morning', tuesday: 'Tuesday', week: 'All week', saturday: 'Saturday'};

// door x-centres, for walking Cee to a door
const DOOR_X = (i: number) => 520 + i * 150 + 70;

const ST: Staging = {
	speakerZoom: 1.1,
	sceneCast: {
		morning: {Jean: {x: 640, pose: 'down', expr: 'annoyed', look: 1}, Cee: {x: 1120, pose: 'tea', expr: 'happy', look: -1}},
		tuesday: {Jean: {x: 640, pose: 'crossed', expr: 'annoyed', look: 1}, Cee: {x: 1120, pose: 'down', expr: 'neutral', look: -1}},
		week: {Jean: {x: 560, pose: 'down', expr: 'happy', look: 1}, Cee: {x: 1060, pose: 'down', expr: 'happy', look: -1}},
		saturday: {Jean: {x: 640, pose: 'down', expr: 'shocked', look: 1}, Cee: {x: 1180, pose: 'down', expr: 'neutral', look: -1}},
	},
	beats: {
		1: [{cam: 'wide', cast: {Jean: {pose: 'point', expr: 'angry'}, Cee: {expr: 'neutral'}}}],
		2: [{cast: {Cee: {pose: 'shrug', expr: 'confused'}}}],
		3: [{cast: {Jean: {pose: 'stop', expr: 'annoyed'}}}, {at: 'Six', cam: {z: 1.35, fx: 960, fy: 330}}, {at: 'Were', cam: {z: 1.15, fx: 700, fy: 500}, cast: {Jean: {pose: 'hip'}}}],
		4: [{cast: {Cee: {pose: 'tea', expr: 'happy'}, Jean: {pose: 'crossed', expr: 'tired'}}}],
		5: [{cast: {Jean: {pose: 'crossed', expr: 'annoyed'}}, cam: {z: 1.2, fx: 640, fy: 480}}],
		6: [{cast: {Cee: {pose: 'plead', expr: 'shocked'}}, cam: {z: 1.45, fx: 1120, fy: 420}}],
		7: [{cast: {Jean: {pose: 'point', expr: 'annoyed'}, Cee: {pose: 'plead', expr: 'sad'}}}],
		8: [{cast: {Cee: {pose: 'shrug', expr: 'smug'}}}],
		9: [{cast: {Jean: {pose: 'hip', expr: 'smug'}}}, {at: 'cook', cast: {Cee: {expr: 'shocked'}}}],
		10: [{cast: {Cee: {pose: 'plead', expr: 'shocked'}, Jean: {pose: 'crossed', expr: 'smug'}}, cam: {z: 1.3, fx: 1120, fy: 440}}],
		11: [
			{cast: {Cee: {x: DOOR_X(4), pose: 'cheer', expr: 'happy'}}},
			{at: 'closed', occ: 1, cast: {Cee: {pose: 'point'}}},
			{at: 'Door', occ: 2, cast: {Cee: {x: DOOR_X(5), pose: 'cheer'}}},
			{at: 'closed', occ: 2, cast: {Cee: {pose: 'point'}}},
			{at: 'Madam', cast: {Cee: {pose: 'shrug', expr: 'smug'}}},
		],
		12: [{cast: {Jean: {pose: 'present', expr: 'happy'}, Cee: {x: DOOR_X(5), expr: 'smug'}}}],
		13: [{cast: {Cee: {x: DOOR_X(5), pose: 'facepalm', expr: 'tired'}, Jean: {expr: 'confused'}}, cam: {z: 1.3, fx: DOOR_X(5) - 40, fy: 460}}],
		14: [{cam: 'wide', cast: {Jean: {pose: 'up', expr: 'shocked'}}}, {at: 'note', cast: {Jean: {pose: 'point', expr: 'annoyed'}}}],
		15: [{cast: {Cee: {pose: 'note', expr: 'sad'}}}],
		16: [{cast: {Jean: {pose: 'phone', expr: 'annoyed'}, Cee: {pose: 'down', expr: 'sad'}}}],
		17: [{cast: {Jean: {pose: 'hip', expr: 'happy'}, Cee: {expr: 'sad'}}}],
		18: [{cast: {Cee: {pose: 'tea', expr: 'sweet'}, Jean: {pose: 'crossed', expr: 'smug'}}}],
		19: [{cast: {Jean: {pose: 'crossed', expr: 'smug'}, Cee: {pose: 'tea', expr: 'sweet'}}}, {at: 'perfect', cast: {Jean: {pose: 'chest', expr: 'sweet'}}}, {at: 'forgiven', cast: {Jean: {pose: 'chest', expr: 'happy'}}}],
		20: [{cast: {Cee: {pose: 'cheer', expr: 'happy'}, Jean: {expr: 'happy'}}}],
		21: [{cast: {Jean: {pose: 'point', expr: 'angry'}, Cee: {expr: 'shocked'}}, cam: {z: 1.15, fx: 1200, fy: 540}}],
		22: [{cast: {Cee: {pose: 'shrug', expr: 'tired'}, Jean: {pose: 'crossed', expr: 'angry'}}, cam: {z: 1.5, fx: 1180, fy: 420}}],
	},
};

// ── cupboard doors over time ──
const swing = (t: number, t0: number, dir: 1 | -1) => {
	const p = Math.min(1, Math.max(0, (t - t0) / 0.3));
	const eased = p < 1 ? p * (1.15 - 0.15 * p) : 1;
	return dir === 1 ? eased : 1 - eased;
};
const sceneStart = (place: string) => TL.scenes.find((s) => s.place === place)!.start;
const M = sceneStart('morning'), W = sceneStart('week'), SAT = sceneStart('saturday');
const OPEN_TIMES = [0, 1, 2, 3, 4, 5].map((i) => M + 0.25 + i * 0.22); // doors fly open as the morning starts
const CLOSE_4 = A(11, 'closed', 1), CLOSE_5 = A(11, 'closed', 2);
const SAT_OPEN = [0, 1, 2, 3, 4, 5].map((i) => SAT + 0.2 + i * 0.12);
const FRIDGE_T = A(21, undefined, undefined, 'start', -0.5);
function doorsAt(t: number): number[] {
	if (t < W) return OPEN_TIMES.map((o) => swing(t, o, 1));
	if (t < SAT) return [0, 0, 0, 0, swing(t, CLOSE_4, -1), swing(t, CLOSE_5, -1)];
	return SAT_OPEN.map((o) => swing(t, o, 1));
}
const openCount = (t: number) => doorsAt(t).filter((d) => d > 0.5).length;

type Fx = {t: number; file: string; vol?: number};
const SFX: Fx[] = [
	{t: 0.2, file: 'pop', vol: 0.5},
	...OPEN_TIMES.map((t) => ({t, file: 'cupboard-open', vol: 0.45})),
	{t: A(3, 'Six'), file: 'pop', vol: 0.5},
	{t: A(6, undefined, undefined, 'end', 0.1), file: 'record-scratch', vol: 0.5},
	{t: A(9, 'cook'), file: 'record-scratch', vol: 0.7},
	{t: CLOSE_4, file: 'cupboard-close', vol: 0.8},
	{t: CLOSE_5, file: 'cupboard-close', vol: 0.8},
	{t: A(12, 'butler'), file: 'sparkle', vol: 0.6},
	...SAT_OPEN.filter((_, i) => i % 2 === 0).map((t) => ({t, file: 'cupboard-open', vol: 0.45})),
	{t: A(16), file: 'pop', vol: 0.5},
	{t: A(18), file: 'tea-pour', vol: 0.6},
	{t: A(19, 'perfect'), file: 'sparkle', vol: 0.6},
	{t: FRIDGE_T, file: 'fridge-open', vol: 0.8},
	{t: A(22, undefined, undefined, 'end', 0.2), file: 'sad-trombone', vol: 0.7},
	{t: TL.endCardStart, file: 'jingle', vol: 0.7},
];

const Counter: React.FC<{t: number}> = ({t}) => {
	if (t < M + 0.3 || t >= TL.endCardStart) return null;
	const n = openCount(t);
	return (
		<div style={{position: 'absolute', right: 46, top: 46, background: n === 0 ? '#6FCF7A' : '#fff', border: `5px solid ${K}`, borderRadius: 18, padding: '10px 24px', fontFamily: 'Fredoka', fontWeight: 700, color: K, boxShadow: '0 6px 0 rgba(0,0,0,.25)', textAlign: 'center', minWidth: 230}}>
			<div style={{fontSize: 26}}>Cupboards open</div>
			<div style={{fontSize: 60, lineHeight: 1, color: n === 6 ? '#E2574C' : K}}>{n} / 6</div>
		</div>
	);
};

const Note: React.FC<{t: number}> = ({t}) => {
	const a = A(16), b = A(16, undefined, undefined, 'end', 0.5);
	if (t < a - 0.1 || t > b) return null;
	const s = popIn((t - a + 0.1) / 0.35) * (t > b - 0.25 ? (b - t) / 0.25 : 1);
	return (
		<AbsoluteFill style={{alignItems: 'center', paddingTop: 110}}>
			<div style={{transform: `scale(${s}) rotate(-3deg)`, width: 760, padding: '44px 54px', background: '#FFFDF4', border: `6px solid ${K}`, boxShadow: `0 14px 0 rgba(0,0,0,.3)`, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 56, lineHeight: 1.3, color: '#2C3440'}}>
				I tried.
				<br />
				The cupboards were stronger than me.
				<div style={{textAlign: 'right', marginTop: 16}}>Love, Cee ♥</div>
			</div>
		</AbsoluteFill>
	);
};

const Sparkles: React.FC<{t: number; at: number; x: number; y: number; w: number}> = ({t, at: t0, x, y, w}) => {
	const p = t - t0;
	if (p < 0 || p > 1.6) return null;
	return (
		<>
			{[0, 1, 2, 3, 4].map((i) => (
				<svg key={i} viewBox="0 0 20 20" width={50} height={50} style={{position: 'absolute', left: x + ((i * 0.27) % 1) * w, top: y + ((i * 0.61) % 1) * 160, opacity: 1 - p / 1.6, transform: `scale(${0.5 + 0.5 * Math.abs(Math.sin(p * 5 + i))}) rotate(${p * 90}deg)`}}>
					<path d="M10 0 L13 7 L20 10 L13 13 L10 20 L7 13 L0 10 L7 7 Z" fill="#F4D35E" stroke={K} strokeWidth={1.5} />
				</svg>
			))}
		</>
	);
};

const TitleCard: React.FC<{t: number}> = ({t}) => {
	if (t >= TL.titleEnd) return null;
	const out = t > TL.titleEnd - 0.3 ? (t - (TL.titleEnd - 0.3)) / 0.3 : 0;
	return (
		<AbsoluteFill style={{background: '#2C3247', justifyContent: 'center', alignItems: 'center', opacity: 1 - out, gap: 24, textAlign: 'center'}}>
			<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 44, color: '#F4D35E', transform: `scale(${popIn(t / 0.4)})`}}>Family Style Funnies</div>
			<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 120, color: '#fff', transform: `scale(${popIn((t - 0.25) / 0.45)})`}}>The Cupboard Doors</div>
			<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 52, color: '#F7C98B', transform: `scale(${popIn((t - 0.5) / 0.45)})`}}>a Jean &amp; Cee story</div>
		</AbsoluteFill>
	);
};
const EndCard: React.FC<{t: number}> = ({t}) => {
	if (t < TL.endCardStart) return null;
	const p = t - TL.endCardStart;
	return (
		<AbsoluteFill style={{background: '#2C3247', justifyContent: 'center', alignItems: 'center', gap: 30, opacity: Math.min(1, p / 0.3)}}>
			<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 110, color: '#fff', transform: `scale(${popIn(p / 0.4)})`}}>Family Style Funnies</div>
			<div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 50, color: '#F4D35E', transform: `scale(${popIn((p - 0.4) / 0.4)})`}}>Subscribe for more Jean &amp; Cee!</div>
		</AbsoluteFill>
	);
};

export const Cupboard: React.FC = () => {
	const frame = useCurrentFrame();
	const t = frame / FPS;
	const cast = castAt(TL, ST, t);
	const scene = currentScene(TL, t);
	const cam = camAt(TL, ST, t, (who: Who, tt: number) => castAt(TL, ST, tt)[who]?.x ?? 960);
	const fridge = t >= FRIDGE_T ? Math.min(1, (t - FRIDGE_T) / 0.4) * 0.85 : 0;
	const shakeT = t - A(9, 'cook');
	const shake = shakeT >= 0 && shakeT < 0.4 ? Math.sin(shakeT * 90) * 14 * (1 - shakeT / 0.4) : 0;
	return (
		<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
			<AbsoluteFill style={{transform: `translate(${960 + shake}px, 540px) scale(${cam.z}) translate(${-cam.fx}px, ${-(cam.fy ?? 540)}px)`, transformOrigin: '0 0'}}>
				<Kitchen doors={doorsAt(t)} fridge={fridge} />
				{(['Cee', 'Jean'] as Who[]).map((who) => cast[who] && <Actor key={who} who={who} s={cast[who]!} mouth={mouthAt(TL, who, t)} t={t} extra={who === 'Jean' ? {shoes: 'slippers'} : undefined} />)}
				<Sparkles t={t} at={A(12, 'butler')} x={520} y={180} w={900} />
				<Sparkles t={t} at={A(19, 'perfect')} x={1080} y={380} w={260} />
			</AbsoluteFill>
			<PlaceLabel tl={TL} t={t} names={PLACES} />
			<Counter t={t} />
			<Captions tl={TL} t={t} />
			<Note t={t} />
			<TitleCard t={t} />
			<EndCard t={t} />
			{TL.lines.map((l) => (
				<Sequence key={l.n} from={Math.round(l.start * FPS)} durationInFrames={Math.ceil((l.end - l.start) * FPS) + 6}>
					<Audio src={staticFile(`cupboard/voice/${l.file}`)} />
				</Sequence>
			))}
			<Sequence from={Math.round(M * FPS)} durationInFrames={Math.round((TL.endCardStart - M) * FPS)}>
				<Audio src={staticFile('sfx/kitchen-tone.mp3')} volume={0.25} loop />
			</Sequence>
			{SFX.map((f, i) => (
				<Sequence key={'fx' + i} from={Math.max(0, Math.round(f.t * FPS))}>
					<Audio src={staticFile(`sfx/${f.file}.mp3`)} volume={f.vol ?? 0.6} />
				</Sequence>
			))}
		</AbsoluteFill>
	);
};
