// Episode 7: "The Flower Knows" — Jean has a secret she must not tell Cee, so she tells the balcony flower. Cee is the flower.
import React from 'react';
import {AbsoluteFill, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {loadHouseFonts} from '../../fonts/fonts';
import script from '../../../episodes/ep07-the-flower-knows/script.json';
import timings from '../../../episodes/ep07-the-flower-knows/timings.json';
import {Audio, FPS, Who, CastState, Staging, Timeline, buildTimeline, at, castAt, mouthAt, camAt, currentScene, Actor, Captions, PlaceLabel, popIn} from '../../engine/engine';
import {Home, Kitchen, Balcony, CoupleBedroom, Blanket, PotFlower} from '../../backgrounds/backgrounds';
import {K, Jean, Cee} from '../../characters/characters';

loadHouseFonts();

const PAUSE: Record<number, number> = {1: 0.15, 3: 0.35, 5: 0.3, 9: 0.4, 13: 0.4, 15: 0.35, 16: 0.4, 17: 0.4, 20: 0.15, 21: 0.6, 22: 0.35, 23: 0.7, 25: 0.35, 26: 0.3, 27: 0.4, 28: 0.35, 29: 0.8};
const ESTABLISH: Record<number, number> = {2: 0.5, 10: 0.7, 14: 0.8, 17: 0.4, 18: 1.0, 24: 0.7, 28: 1.0};
export const TL: Timeline = buildTimeline(script.map((l: any) => ({...l, pause: PAUSE[l.n], establish: ESTABLISH[l.n]})), timings as any, {title: 1.6, establish: 0.6, gap: 0.22, endHold: 0.6, endCard: 5, cold: 1, trim: true});
export const EP07_FRAMES = Math.ceil(TL.duration * FPS);
const A = (line: number, word?: string, occ?: number, edge?: 'start' | 'end', offset?: number) => at(TL, {line, word, occ, edge, offset});
const E = (line: number, offset = 0) => A(line, undefined, undefined, 'end', offset);
const sceneStart = (p: string) => TL.scenes.find((s) => s.place === p)!.start;
const PLACES: Record<string, string> = {home: 'At home', kitchen: 'The bribe', bed: '2 a.m.', plan: 'The plan', balcony: 'The balcony', after: 'Two minutes later', lamp: 'The next evening'};
const bg = (p: string) => (p === 'cold' ? 'balcony' : p === 'plan' || p === 'after' || p === 'lamp' ? 'home' : p);

const ST: Staging = {
	speakerZoom: 1.14,
	sceneCast: {
		cold: {Jean: {x: 720, pose: 'down', expr: 'confused', look: 1}, Cee: {x: 1250, pose: 'cheer', expr: 'shocked', look: 0}},
		home: {Jean: {x: 640, pose: 'down', expr: 'neutral', look: 1}, Cee: {x: 1140, pose: 'phone', expr: 'neutral', look: 0}},
		kitchen: {Jean: {x: 700, pose: 'crossed', expr: 'smug', look: 1}, Cee: {x: 1180, pose: 'plead', expr: 'sweet', look: -1}},
		bed: {Jean: {x: 755, pose: 'down', expr: 'sweet', look: 0}, Cee: {x: 1165, pose: 'down', expr: 'neutral', look: -1}},
		plan: {Cee: {x: 760, pose: 'down', expr: 'smug', look: 1}},
		balcony: {Jean: {x: 720, pose: 'down', expr: 'neutral', look: 1}, Cee: {x: 1250, pose: 'cheer', expr: 'neutral', look: -1}},
		after: {Jean: {x: 620, pose: 'down', expr: 'neutral', look: 1}, Cee: {x: 1160, pose: 'down', expr: 'sad', look: -1}},
		lamp: {Cee: {x: 330, pose: 'down', expr: 'neutral', look: 1}, Jean: {x: 700, pose: 'down', expr: 'sweet', look: -1}},
	},
	beats: {
		1: [{cam: {z: 1.35, fx: 940, fy: 560}, cast: {Jean: {pose: 'stop', expr: 'confused'}}}, {at: 'flower', cam: {z: 1.6, fx: 1180, fy: 540}}, {at: 'shoes', cam: {z: 2, fx: 1250, fy: 800}, cast: {Jean: {pose: 'up', expr: 'shocked'}}}],
		2: [{cam: 'wide', cast: {Jean: {pose: 'up', expr: 'happy'}}}, {at: 'Something', cam: {z: 1.35, fx: 700, fy: 540}, cast: {Jean: {pose: 'chest', expr: 'shocked'}}}, {at: 'big', cam: {z: 1.7, fx: 660, fy: 520}, cast: {Jean: {pose: 'present', expr: 'happy'}}}],
		3: [{cam: {z: 1.6, fx: 1140, fy: 520}, cast: {Jean: {expr: 'neutral'}}}],
		4: [{cam: {z: 1.3, fx: 800, fy: 540}, cast: {Jean: {pose: 'hip', expr: 'annoyed'}}}, {at: 'ask', cast: {Jean: {pose: 'point', expr: 'annoyed'}, Cee: {look: -1}}}],
		5: [{cam: {z: 1.4, fx: 1100, fy: 530}, cast: {Cee: {pose: 'shrug', expr: 'smug', look: -1}, Jean: {expr: 'annoyed'}}}],
		6: [{cam: {z: 1.25, fx: 760, fy: 540}, cast: {Jean: {pose: 'down', expr: 'tired', look: 0}}}, {at: 'swore', cast: {Jean: {pose: 'chest', expr: 'neutral'}}}, {at: 'Especially', cam: 'wide', cast: {Jean: {pose: 'point', expr: 'smug', look: 1}, Cee: {pose: 'phone', expr: 'shocked', look: -1}}}],
		7: [{cam: {z: 1.6, fx: 1140, fy: 510}, cast: {Cee: {pose: 'down', expr: 'confused', look: -1}}}, {at: 'sit', cam: 'wide', cast: {Cee: {x: 1000, pose: 'plead', expr: 'sweet'}, Jean: {expr: 'smug'}}}],
		8: [{cam: {z: 1.35, fx: 700, fy: 540}, cast: {Jean: {pose: 'crossed', expr: 'smug', look: 0}}}, {at: 'vault', cast: {Jean: {pose: 'stop', expr: 'smug'}}}],
		9: [{cam: {z: 1.25, fx: 960, fy: 540}, cast: {Cee: {pose: 'point', expr: 'happy', flip: true}}}, {at: 'birthday', cast: {Cee: {pose: 'cheer', expr: 'happy', flip: false}, Jean: {expr: 'tired', look: -1}}}, {at: 'Twice', cam: {z: 1.6, fx: 960, fy: 520}, cast: {Cee: {pose: 'facepalm', expr: 'tired'}, Jean: {expr: 'shocked', look: 0}}}],
		10: [{cam: 'wide'}, {at: 'suya', cam: {z: 1.35, fx: 1050, fy: 560}, cast: {Jean: {expr: 'happy'}}}, {at: 'Now', cam: {z: 1.6, fx: 1160, fy: 520}, cast: {Cee: {expr: 'smug'}}}],
		11: [{cam: {z: 1.35, fx: 760, fy: 550}, cast: {Jean: {x: 860, pose: 'chest', expr: 'happy'}}}, {at: 'question', cast: {Jean: {pose: 'stop', expr: 'smug'}, Cee: {pose: 'shrug', expr: 'sad'}}}],
		12: [{cam: {z: 1.4, fx: 1120, fy: 540}, cast: {Cee: {pose: 'plead', expr: 'sad'}}}, {at: 'small', cam: {z: 1.75, fx: 1180, fy: 510}, cast: {Cee: {expr: 'sweet'}}}],
		13: [{cam: {z: 1.4, fx: 860, fy: 540}, cast: {Jean: {pose: 'stop', expr: 'shocked'}}}, {at: 'climbing', cam: {z: 1.75, fx: 860, fy: 520}, cast: {Jean: {pose: 'chest', expr: 'shocked', look: 0}, Cee: {expr: 'shocked'}}}],
		14: [{cam: 'wide'}, {at: 'asleep', cam: {z: 1.4, fx: 1060, fy: 620}}, {at: 'snore', cam: {z: 1.6, fx: 1120, fy: 620}, cast: {Cee: {expr: 'smug'}}}],
		15: [{cam: {z: 1.6, fx: 800, fy: 620}}, {at: 'Snore', occ: 3, cam: 'wide', cast: {Cee: {expr: 'shocked'}}}],
		16: [{cam: {z: 1.8, fx: 1165, fy: 620}, cast: {Cee: {expr: 'shocked', look: 0}, Jean: {expr: 'smug', look: 1}}}],
		17: [{cam: {z: 1.2, fx: 860, fy: 540}}, {at: 'balcony', cast: {Cee: {pose: 'point'}}}, {at: 'So', cam: {z: 1.35, fx: 860, fy: 530}, cast: {Cee: {pose: 'note', expr: 'smug', look: 0}}}, {at: 'I', cam: {z: 1.7, fx: 760, fy: 520}, cast: {Cee: {pose: 'hug', expr: 'happy', look: 0}}}],
		18: [{cam: {z: 1.15, fx: 960, fy: 540}, cast: {Jean: {x: 900, pose: 'chest', expr: 'sweet'}}}, {at: 'only', cam: {z: 1.45, fx: 1080, fy: 520}}, {at: 'Listen', cam: {z: 1.75, fx: 1090, fy: 510}, cast: {Jean: {pose: 'phone', expr: 'smug'}, Cee: {expr: 'smug', look: -1}}}],
		19: [{cam: {z: 1.35, fx: 960, fy: 530}, cast: {Jean: {pose: 'present', expr: 'happy'}}}, {at: 'Hide', cam: {z: 1.2, fx: 1060, fy: 540}, cast: {Jean: {pose: 'phone', expr: 'happy'}, Cee: {expr: 'shocked', look: 0}}}],
		20: [{cam: {z: 1.2, fx: 1060, fy: 540}, cast: {Jean: {pose: 'up', expr: 'happy'}, Cee: {expr: 'shocked', look: -1}}}, {at: 'ladder', cast: {Jean: {pose: 'point', expr: 'happy'}, Cee: {expr: 'annoyed', look: 0}}}, {at: 'slipper', cam: {z: 1.6, fx: 1230, fy: 520}, cast: {Jean: {pose: 'chest', expr: 'happy'}, Cee: {expr: 'angry', look: 0}}}],
		21: [{cam: {z: 1.7, fx: 1250, fy: 520}, cast: {Cee: {pose: 'angry', expr: 'angry', look: -1}, Jean: {expr: 'shocked'}}}, {at: 'emergency', cam: {z: 1.35, fx: 1080, fy: 540}}],
		22: [{cam: {z: 1.35, fx: 1000, fy: 560}, cast: {Jean: {x: 780, pose: 'stop', expr: 'confused'}, Cee: {pose: 'cheer', expr: 'shocked', look: 0}}}, {at: 'flower', cam: {z: 1.6, fx: 1180, fy: 540}}, {at: 'shoes', cam: {z: 2, fx: 1250, fy: 800}, cast: {Jean: {pose: 'up', expr: 'shocked'}}}],
		23: [{cam: {z: 1.7, fx: 1250, fy: 510}, cast: {Cee: {pose: 'cheer', expr: 'sweet', look: 0}, Jean: {pose: 'crossed', expr: 'annoyed'}}}, {at: 'imported', cam: {z: 1.3, fx: 1040, fy: 540}}],
		24: [{cam: 'wide', cast: {Cee: {pose: 'shrug', expr: 'sad'}}}, {at: 'About', cam: {z: 1.45, fx: 1140, fy: 530}, cast: {Cee: {pose: 'plead', expr: 'sad'}}}, {at: 'admin', cast: {Cee: {pose: 'point', expr: 'annoyed', flip: true}, Jean: {expr: 'shocked', look: 0}}, cam: {z: 1.15, fx: 940, fy: 540}}],
		25: [{cam: {z: 1.6, fx: 640, fy: 520}, cast: {Jean: {pose: 'down', expr: 'shocked', look: 0}}}, {at: 'love', cam: {z: 1.15, fx: 860, fy: 560}, cast: {Jean: {pose: 'present', expr: 'sweet', look: 1}, Cee: {expr: 'annoyed'}}}, {at: 'small', cast: {Jean: {pose: 'chest', expr: 'sweet', look: -1}}}],
		26: [{cam: {z: 1.7, fx: 1160, fy: 510}, cast: {Cee: {pose: 'cheer', expr: 'shocked', look: -1}}}, {at: 'admin', cam: {z: 1.15, fx: 900, fy: 540}, cast: {Jean: {expr: 'tired', look: 0}}}],
		27: [{cam: {z: 1.35, fx: 740, fy: 540}, cast: {Jean: {pose: 'point', expr: 'annoyed'}}}, {at: 'lent', cam: 'wide', cast: {Jean: {pose: 'hip', expr: 'angry'}, Cee: {pose: 'facepalm', expr: 'tired'}}}],
		28: [{cam: 'wide'}, {at: 'flowers', cam: {z: 1.35, fx: 640, fy: 530}, cast: {Jean: {x: 580, pose: 'chest', expr: 'smug'}}}, {at: 'Today', cast: {Jean: {pose: 'present', expr: 'happy'}}}, {at: 'wrong', cam: {z: 1.55, fx: 620, fy: 520}, cast: {Jean: {pose: 'up', expr: 'happy'}}}],
		29: [{cam: {z: 1.9, fx: 505, fy: 500}, cast: {Jean: {pose: 'down', expr: 'happy'}}}, {at: 'houses', cast: {Jean: {expr: 'shocked', look: 0}}}],
		30: [{cam: 'wide', cast: {Jean: {x: 760, pose: 'hip', expr: 'annoyed', look: -1}, Cee: {expr: 'neutral', look: 0}}}, {at: 'So', cast: {Jean: {pose: 'point', expr: 'smug', look: 0}}}, {at: 'Yes', cast: {Jean: {pose: 'present', expr: 'happy', look: 0}, Cee: {pose: 'shrug'}}}],
	},
};

// ── the secret meter: how close Jean is to bursting (0..1), linear between keys ──
const METER: [number, number][] = [[sceneStart('home'), 0.2], [A(2, 'big'), 0.35], [A(6, 'swore'), 0.45], [A(8, 'vault'), 0.55], [A(11), 0.6], [A(13), 0.75], [A(13, 'climbing'), 0.9], [A(14), 0.85], [A(18), 0.92], [A(18, 'Listen'), 1], [A(19, 'group'), 1], [E(20), 0.05], [sceneStart('lamp'), 0.6], [A(28, 'wrong') - 0.1, 1], [E(28), 0.05]];
const meter = (t: number) => {
	for (let i = METER.length - 1; i >= 0; i--) {
		if (t < METER[i][0]) continue;
		const n = METER[i + 1];
		return n ? METER[i][1] + (n[1] - METER[i][1]) * ((t - METER[i][0]) / (n[0] - METER[i][0])) : METER[i][1];
	}
	return 0.2;
};
const SecretMeter: React.FC<{t: number; place: string}> = ({t, place}) => {
	if (!['home', 'kitchen', 'bed', 'balcony', 'lamp'].includes(place) || t < TL.titleEnd || t > (place === 'balcony' ? A(21) : A(30))) return null;
	const v = meter(t);
	const sh = v > 0.8 ? Math.sin(t * 60) * 5 * v : 0;
	return (
		<svg width={190} height={620} style={{position: 'absolute', right: 24 + sh, top: 50}}>
			<rect x={5} y={5} width={180} height={74} rx={18} fill="#FFFDF4" stroke={K} strokeWidth={6} />
			<text x={95} y={36} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={28} fill={K}>JEAN'S</text>
			<text x={95} y={66} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={28} fill="#D8403A">SECRET</text>
			<rect x={67} y={96} width={56} height={400} rx={28} fill="#fff" stroke={K} strokeWidth={6} />
			<circle cx={95} cy={540} r={56} fill="#E2574C" stroke={K} strokeWidth={6} />
			<rect x={76} y={484 - 370 * v} width={38} height={370 * v + 40} rx={16} fill="#E2574C" />
			{[0.25, 0.5, 0.75].map((m) => <path key={m} d={`M123 ${484 - 370 * m} L146 ${484 - 370 * m}`} stroke={K} strokeWidth={5} />)}
			<text x={95} y={556} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={36} fill="#fff">{Math.round(v * 100)}%</text>
		</svg>
	);
};

// Steam from Jean's ears when the secret is trying to get out.
const Steam: React.FC<{t: number; x: number}> = ({t, x}) => (
	<g>
		{[-1, 1].map((d) => [0, 1, 2].map((i) => {
			const p = (t * 1.6 + i / 3) % 1;
			return <circle key={d + '-' + i} cx={x + d * (52 + p * 90)} cy={510 - p * 60} r={9 + p * 22} fill="#fff" stroke={K} strokeWidth={4} opacity={1 - p * 0.9} />;
		}))}
	</g>
);

// ── Cee's flower costume. Petals go behind him, the bottomless pot and the leaves in front. ──
const bob = (t: number) => Math.sin(t * 2.2 + 3) * 3;
const Petals: React.FC<{t: number; x: number; droop?: boolean}> = ({t, x, droop}) => (
	<g transform={`translate(${x},${466 + bob(t)}) rotate(${Math.sin(t * 1.5) * 4})`}>
		{Array.from({length: 11}).map((_, i) => <ellipse key={i} cx={0} cy={-104} rx={36} ry={58} fill={i % 2 ? '#F27BA6' : '#F7A3C2'} stroke={K} strokeWidth={5} transform={`rotate(${i * (360 / 11)}) ${droop && i % 4 === 1 ? 'translate(14,26) rotate(24)' : ''}`} />)}
	</g>
);
const HANDS: Record<string, [number, number]> = {cheer: [-133, 433], angry: [-111, 400]};
const PotBody: React.FC<{t: number; x: number; pose: string}> = ({t, x, pose}) => {
	const h = HANDS[pose];
	const leaf = (dx: number, y: number, rot: number, s = 1) => <path key={dx + '' + y} transform={`translate(${x + dx},${y}) rotate(${rot + Math.sin(t * 2 + dx) * 4}) scale(${s})`} d="M0 0 Q-46 -50 0 -130 Q46 -50 0 0 Z M0 -8 L0 -100" fill="#6FA86A" stroke={K} strokeWidth={5} strokeLinejoin="round" />;
	return (
		<g transform={`translate(0,${bob(t)})`}>
			{h && [leaf(h[0], h[1] + 10, -38, 0.9), leaf(-h[0], h[1] + 10, 38, 0.9)]}
			{leaf(-74, 716, -52, 0.85)}{leaf(74, 716, 52, 0.85)}
			<path d={`M${x - 112} 716 L${x + 112} 716 L${x + 84} 862 L${x - 84} 862 Z`} fill="#C8693C" stroke={K} strokeWidth={6} strokeLinejoin="round" />
			<rect x={x - 124} y={694} width={248} height={42} rx={8} fill="#D97B4A" stroke={K} strokeWidth={6} />
			<path d={`M${x - 60} 780 L${x + 60} 780`} stroke="#A9532B" strokeWidth={8} strokeLinecap="round" strokeDasharray="24 16" />
		</g>
	);
};
// Cee's lamp costume: the living-room lampshade, over his eyes.
const LampHat: React.FC<{t: number; x: number; lit: boolean}> = ({t, x, lit}) => (
	<g transform={`translate(0,${bob(t)})`}>
		<path d={`M${x - 118} 490 L${x + 118} 490 L${x + 62} 330 L${x - 62} 330 Z`} fill={lit ? '#FFE98A' : '#F4D35E'} stroke={K} strokeWidth={6} strokeLinejoin="round" />
		<path d={`M${x + 84} 490 L${x + 84} 560`} stroke={K} strokeWidth={4} /><circle cx={x + 84} cy={566} r={8} fill="#E2574C" stroke={K} strokeWidth={3} />
	</g>
);
const Suya: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x},${y}) scale(${s})`}>
		{[-44, -16, 12, 40].map((dx, i) => (
			<g key={dx} transform={`translate(${dx},0) rotate(${(i - 1.5) * 9})`}>
				<path d="M0 20 L0 -112" stroke={K} strokeWidth={9} strokeLinecap="round" /><path d="M0 20 L0 -112" stroke="#D9B77A" strokeWidth={4} strokeLinecap="round" />
				{[-12, -42, -72].map((y2) => <rect key={y2} x={-14} y={y2 - 12} width={28} height={26} rx={7} fill={y2 === -42 ? '#A5522A' : '#8C3F1E'} stroke={K} strokeWidth={4} />)}
			</g>
		))}
		<path d="M-86 -6 L86 -6 L66 44 L-66 44 Z" fill="#F2EFE4" stroke={K} strokeWidth={5} strokeLinejoin="round" />
		<path d="M-60 8 L50 8 M-56 22 L40 22" stroke="#B7B2A4" strokeWidth={4} />
		{[-50, 0, 48].map((dx) => <circle key={dx} cx={dx} cy={-6} r={11} fill="none" stroke="#B565A7" strokeWidth={5} />)}
	</g>
);

const Pop: React.FC<{t: number; a: number; b: number; children: React.ReactNode; top?: number; left?: number; right?: number; rot?: number}> = ({t, a, b, children, top = 60, left, right, rot = -3}) => {
	if (t < a - 0.05 || t > b) return null;
	const s = popIn((t - a + 0.05) / 0.32) * (t > b - 0.2 ? Math.max(0, (b - t) / 0.2) : 1);
	const mid = left === undefined && right === undefined;
	return <div style={{position: 'absolute', top, left: mid ? 0 : left, right: mid ? 0 : right, display: 'flex', justifyContent: 'center'}}><div style={{transform: `scale(${s}) rotate(${rot}deg)`}}>{children}</div></div>;
};
const card: React.CSSProperties = {background: '#FFFDF4', border: `6px solid ${K}`, boxShadow: '0 10px 0 rgba(0,0,0,.28)', fontFamily: 'Fredoka', fontWeight: 600, color: K, borderRadius: 20};
const sub = (s: string, size = 34) => <div style={{fontSize: size, color: '#7A7A86'}}>{s}</div>;
const Row: React.FC<{on: boolean; children: React.ReactNode}> = ({on, children}) => <div style={{fontSize: 44, lineHeight: 1.35, opacity: on ? 1 : 0, whiteSpace: 'nowrap'}}>{children}</div>;
const Bubble: React.FC<{on: boolean; from: string; c: string; children: React.ReactNode}> = ({on, from, c, children}) => (
	<div style={{opacity: on ? 1 : 0, background: '#fff', border: `4px solid ${K}`, borderRadius: 16, padding: '4px 18px 8px', marginTop: 10, fontSize: 36, lineHeight: 1.2}}><div style={{fontSize: 24, color: c, fontWeight: 700}}>{from}</div>{children}</div>
);
const Vault: React.FC = () => (
	<svg width={260} height={240} viewBox="0 0 260 240"><rect x={10} y={10} width={240} height={204} rx={18} fill="#9AA3B2" stroke={K} strokeWidth={8} /><rect x={34} y={34} width={192} height={156} rx={10} fill="#C3CAD6" stroke={K} strokeWidth={6} /><circle cx={130} cy={112} r={48} fill="#5A5F6B" stroke={K} strokeWidth={6} /><path d="M130 72 L130 152 M90 112 L170 112" stroke="#F4D35E" strokeWidth={10} strokeLinecap="round" /><path d="M50 214 L50 234 M210 214 L210 234" stroke={K} strokeWidth={18} /></svg>
);
const Ladder = () => <svg width={90} height={110} viewBox="0 0 90 110"><path d="M20 106 L30 6 M70 106 L60 6 M27 34 L63 34 M24 60 L66 60 M22 86 L68 86" stroke={K} strokeWidth={14} strokeLinecap="round" /><path d="M20 106 L30 6 M70 106 L60 6 M27 34 L63 34 M24 60 L66 60 M22 86 L68 86" stroke="#F4A24C" strokeWidth={6} strokeLinecap="round" /></svg>;
const Blender = () => <svg width={90} height={110} viewBox="0 0 90 110"><path d="M20 12 L70 12 L62 70 L28 70 Z" fill="#BEE3F5" stroke={K} strokeWidth={5} strokeLinejoin="round" /><rect x={24} y={70} width={42} height={34} rx={6} fill="#E2574C" stroke={K} strokeWidth={5} /><rect x={30} y={2} width={30} height={12} rx={4} fill={K} /><circle cx={45} cy={87} r={7} fill="#fff" stroke={K} strokeWidth={3} /></svg>;
const Slipper = () => <svg width={90} height={110} viewBox="0 0 90 110"><path d="M45 6 Q76 12 70 52 Q66 104 45 104 Q24 104 20 52 Q14 12 45 6 Z" fill="#3E6FB0" stroke={K} strokeWidth={5} /><path d="M45 24 Q24 34 22 62 M45 24 Q66 34 68 62" stroke="#F4D35E" strokeWidth={9} fill="none" strokeLinecap="round" /></svg>;
const Pan = () => <svg width={250} height={130} viewBox="0 0 250 130"><path d="M140 66 L236 66" stroke={K} strokeWidth={24} strokeLinecap="round" /><path d="M140 66 L236 66" stroke="#8A5A3C" strokeWidth={13} strokeLinecap="round" /><circle cx={76} cy={66} r={58} fill="#4A4F5C" stroke={K} strokeWidth={6} /><circle cx={76} cy={66} r={42} fill="#2C3247" /></svg>;
const Crown = () => <svg width={60} height={46} viewBox="0 0 60 46" style={{verticalAlign: 'middle'}}><path d="M6 40 L4 10 L18 22 L30 4 L42 22 L56 10 L54 40 Z" fill="#F4D35E" stroke={K} strokeWidth={5} strokeLinejoin="round" /></svg>;
const House: React.FC<{c: string}> = ({c}) => <svg width={100} height={100} viewBox="0 0 100 100"><path d="M10 50 L50 10 L90 50 L90 94 L10 94 Z" fill={c} stroke={K} strokeWidth={6} strokeLinejoin="round" /><rect x={40} y={60} width={22} height={34} fill="#8A5A3C" stroke={K} strokeWidth={4} /></svg>;

const Cards: React.FC<{t: number}> = ({t}) => (
	<>
		<Pop t={t} a={A(3)} b={E(4, 0.1)} left={90} top={90} rot={-3}><div style={{...card, padding: '12px 34px', fontSize: 50}}>Cee's interest:<div style={{fontSize: 100, lineHeight: 1, fontWeight: 700, color: '#E2574C'}}>0%</div></div></Pop>
		<Pop t={t} a={A(6, 'Especially')} b={E(7, 0.1)} left={90} top={90} rot={-3}><div style={{...card, padding: '12px 34px', fontSize: 50}}>Cee's interest:<div style={{fontSize: 100, lineHeight: 1, fontWeight: 700, color: '#3F8A33'}}>{t >= A(7) ? '1,000%' : '100%'}</div></div></Pop>
		<Pop t={t} a={A(8, 'bank')} b={A(9, 'announced', 1, 'start', -0.1)} left={120} top={80} rot={-4}><div style={{...card, padding: '16px 30px', textAlign: 'center', fontSize: 46}}><Vault /><div>JEAN'S MOUTH</div>{t >= A(9) && <div style={{color: '#D8403A', fontSize: 40}}>(door is open)</div>}</div></Pop>
		<Pop t={t} a={A(9, 'announced')} b={E(9, 0.35)} left={90} top={80} rot={-3}>
			<div style={{...card, background: '#F27BA6', color: '#fff', padding: '14px 36px', textAlign: 'center', fontSize: 58, lineHeight: 1.1}}>CEE'S<br /><span style={{textDecoration: 'line-through', textDecorationColor: K}}>SURPRISE</span><br />BIRTHDAY{t >= A(9, 'Twice') && <div style={{color: '#F4D35E', fontSize: 80, WebkitTextStroke: `6px ${K}`, paintOrder: 'stroke fill'}}>×2</div>}</div>
		</Pop>
		<Pop t={t} a={A(11, 'enter')} b={E(11, 0.35)} left={90} top={80} rot={-3}><div style={{...card, padding: '14px 36px'}}><Row on><span style={{color: '#3F8A33'}}>✓</span> Suya: may enter</Row><Row on={t >= A(11, 'question')}><span style={{color: '#D8403A'}}>✗</span> Question: go home</Row></div></Pop>
		<Pop t={t} a={A(12, 'letter')} b={E(12, 0.2)} left={110} top={90} rot={-3}><div style={{...card, padding: '14px 40px', fontSize: 100, letterSpacing: 16}}>? _ _ _ _</div></Pop>
		<Pop t={t} a={A(14, 'snore')} b={A(15) - 0.05} left={90} top={150} rot={-3}><div style={{...card, padding: '14px 36px'}}><Row on>2 snores = about me</Row></div></Pop>
		<Pop t={t} a={A(15)} b={E(16, 0.35)} left={90} top={150} rot={-3}><div style={{...card, padding: '14px 36px', textAlign: 'center', fontSize: 46}}>Snores:<div style={{fontSize: 130, lineHeight: 1, fontWeight: 700, color: '#3E6FB0'}}>{[1, 2, 3].filter((n) => t >= A(15, 'Snore', n) - 0.05).length || 1}</div>{t >= A(16) && <div style={{color: '#D8403A'}}>not in the agreement</div>}</div></Pop>
		<Pop t={t} a={A(17, 'balcony')} b={E(17, 0.3)} left={1090} top={60} rot={2}>
			<div style={{...card, padding: '18px 34px', width: 640}}>
				<div style={{fontSize: 48, fontWeight: 700, color: '#3F8A33'}}>OPERATION FLOWER</div>
				<div style={{display: 'flex', alignItems: 'center', gap: 16}}>
					<svg width={190} height={300}><PotFlower x={95} y={294} s={0.78} /></svg>
					<div><Row on={t >= A(17, 'everything')}>1. Wear a pot</Row><Row on={t >= A(17, 'So')}>2. Add petals</Row><Row on={t >= A(17, 'tonight')}>3. Hold leaves</Row><Row on={t >= A(17, 'I')}><b>4. DON'T TALK</b></Row></div>
				</div>
			</div>
		</Pop>
		<Pop t={t} a={A(19, 'group')} b={A(20, 'borrows', 1, 'start', -0.1)} left={90} top={60} rot={-2}>
			<div style={{...card, padding: '16px 24px 22px', width: 560, background: '#DDEBD8'}}>
				<div style={{fontSize: 46, fontWeight: 700, background: '#3F8A33', color: '#fff', borderRadius: 14, padding: '6px 20px', border: `4px solid ${K}`}}>{t >= A(19, 'Hide') ? 'Hide, Cee Is Coming' : 'Estate group chat'}</div>
				<Bubble on={t >= A(19, 'Hide')} from="House 4" c="#3E6FB0">He is outside! Lock up!</Bubble>
				<Bubble on={t >= A(19, 'Cee')} from="House 9" c="#D9741A">Too late. He has my iron.</Bubble>
				<Bubble on={t >= A(20)} from="House 2" c="#9B85BD">Has anyone seen my ladder?</Bubble>
			</div>
		</Pop>
		<Pop t={t} a={A(20, 'borrows')} b={E(21, 0.2)} left={90} top={70} rot={-3}>
			<div style={{...card, padding: '14px 34px'}}><div style={{fontSize: 42, fontWeight: 700, color: '#D8403A'}}>BORROWED "FOR 5 MINUTES"</div>
				<div style={{display: 'flex', gap: 30, marginTop: 10, justifyContent: 'center', height: 150}}>{([['ladder', Ladder, '2 years'], ['blender', Blender, '8 months'], ['slipper', Slipper, '1 (left)']] as [string, React.FC, string][]).map(([w, I, s]) => <div key={w} style={{textAlign: 'center', transform: `scale(${popIn((t - A(20, w)) / 0.3)})`}}><I />{sub(s, 30)}</div>)}</div>
			</div>
		</Pop>
		<Pop t={t} a={A(23, 'imported')} b={E(23, 0.65)} left={90} top={80} rot={-3}><div style={{...card, padding: '14px 36px', fontSize: 48}}>IMPORTED FLOWER{sub('Speaks English. Shoe size 44.', 38)}</div></Pop>
		<Pop t={t} a={A(24, 'group')} b={E(26, 0.35)} right={70} top={50} rot={2}>
			<div style={{...card, padding: '16px 26px 20px', width: 500, background: '#DDEBD8'}}>
				<div style={{fontSize: 42, fontWeight: 700, background: '#3F8A33', color: '#fff', borderRadius: 14, padding: '6px 18px', border: `4px solid ${K}`}}>Hide, Cee Is Coming</div>
				<div style={{fontSize: 38, marginTop: 8}}>Members: everybody</div>
				<div style={{fontSize: 38}}>Not a member: Cee</div>
				<div style={{fontSize: 52, fontWeight: 700, marginTop: 6, opacity: t >= A(24, 'admin') ? 1 : 0}}>Admin: {t >= A(26, 'admin') ? <span style={{color: '#8A6FC0'}}>JEAN <Crown /></span> : <span style={{color: '#D8403A'}}>? ? ?</span>}</div>
			</div>
		</Pop>
		<Pop t={t} a={A(27, 'frying')} b={E(27, 0.4)} right={90} top={60} rot={3}><div style={{...card, padding: '14px 34px', textAlign: 'center'}}><Pan /><div style={{fontSize: 42}}>Owner: <b>Jean</b></div>{t >= A(27, 'lent') && <div style={{fontSize: 42, color: '#D8403A'}}>Lent to: <b>Jean</b></div>}</div></Pop>
		<Pop t={t} a={A(28, 'returned')} b={E(28, 0.2)} left={1100} top={60} rot={2}>
			<div style={{...card, padding: '14px 34px'}}><div style={{fontSize: 44, fontWeight: 700, color: t >= A(28, 'wrong') ? '#D8403A' : '#3F8A33'}}>{t >= A(28, 'wrong') ? 'RETURNED… SOMEWHERE' : 'RETURNED!'}</div>
				<div style={{display: 'flex', gap: 34, justifyContent: 'center', marginTop: 8}}>{([[Ladder, '#F27BA6'], [Blender, '#8FD3F4'], [Slipper, '#F4D35E']] as [React.FC, string][]).map(([I, c], i) => <div key={i} style={{textAlign: 'center', fontSize: 50, lineHeight: 1}}><I /><br />{t >= A(28, 'wrong') ? <span style={{color: '#D8403A'}}>✗</span> : <span style={{color: '#3F8A33'}}>↓</span>}<br /><House c={c} /></div>)}</div>
			</div>
		</Pop>
	</>
);

const Poll: React.FC<{t: number}> = ({t}) => {
	const btn = (label: string, c: string, a: number) => <div style={{...card, background: c, color: '#fff', fontSize: 110, fontWeight: 700, padding: '10px 70px', transform: `scale(${popIn((t - a) / 0.35)})`}}>{label}</div>;
	if (t < A(30, 'keep') - 0.05 || t >= TL.endCardStart) return null;
	return <div style={{position: 'absolute', left: 960, top: 60, width: 860, textAlign: 'center'}}><div style={{...card, display: 'inline-block', fontSize: 58, padding: '10px 36px', marginBottom: 26, transform: `scale(${popIn((t - A(30, 'keep')) / 0.3)})`}}>Can YOU keep a secret?</div><div style={{display: 'flex', gap: 50, justifyContent: 'center'}}>{btn('YES', '#3F8A33', A(30, 'Yes'))}{btn('NO', '#D8403A', A(30, 'no'))}</div></div>;
};

const TitleCard: React.FC<{t: number}> = ({t}) => {
	const p = t - TL.titleStart;
	if (p < 0 || t >= TL.titleEnd) return null;
	const out = t > TL.titleEnd - 0.25 ? (t - (TL.titleEnd - 0.25)) / 0.25 : 0;
	const s = popIn((p + 0.1) / 0.35);
	return (
		<AbsoluteFill style={{background: '#F27BA6', justifyContent: 'center', alignItems: 'center', opacity: 1 - out, textAlign: 'center'}}>
			<svg width={1920} height={1080} style={{position: 'absolute'}}><g transform={`rotate(${Math.sin(p * 9) * 3} 230 1000)`}><PotFlower x={230} y={1010} s={1.9} c="#FFFDF4" /></g><g transform={`rotate(${-Math.sin(p * 9) * 3} 1690 1000)`}><PotFlower x={1690} y={1010} s={1.9} c="#FFFDF4" /></g></svg>
			<div style={{position: 'relative', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 48, color: '#fff', transform: `scale(${s})`}}>Family Style Funnies</div>
			<div style={{position: 'relative', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 150, lineHeight: 1.02, color: '#fff', WebkitTextStroke: `20px ${K}`, paintOrder: 'stroke fill', transform: `scale(${s}) rotate(-3deg)`}}>THE FLOWER<br />KNOWS</div>
		</AbsoluteFill>
	);
};

const EndCard: React.FC<{t: number}> = ({t}) => {
	if (t < TL.endCardStart) return null;
	const p = t - TL.endCardStart;
	return (
		<AbsoluteFill style={{background: '#2C3247', justifyContent: 'center', alignItems: 'center', gap: 26, opacity: Math.min(1, p / 0.3)}}>
			<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 110, color: '#fff', transform: `scale(${popIn(p / 0.4)})`}}>Family Style Funnies</div>
			<div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 50, color: '#F4D35E', transform: `scale(${popIn((p - 0.4) / 0.4)})`}}>Subscribe. The flower already did!</div>
			<div style={{position: 'absolute', left: 140, bottom: 0}}><Jean height={460} pose="crossed" expr="smug" look={1} shoes="slippers" /></div>
			<svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><PotFlower x={1620} y={1060} s={1.25} /></svg>
		</AbsoluteFill>
	);
};

type Fx = {t: number; file: string; vol?: number};
const SFX: Fx[] = [
	{t: A(1, 'shoes'), file: 'record-scratch', vol: 0.5},
	{t: TL.titleStart, file: 'whoosh-ding', vol: 0.6},
	{t: A(2, 'big'), file: 'sparkle', vol: 0.45},
	{t: A(3), file: 'pop', vol: 0.45},
	{t: A(4), file: 'record-scratch', vol: 0.3},
	{t: A(6, 'Especially'), file: 'whoosh-ding', vol: 0.4},
	{t: A(7, 'sit'), file: 'footsteps', vol: 0.3},
	{t: A(8, 'vault'), file: 'cupboard-close', vol: 0.6},
	{t: A(9, 'announced'), file: 'cupboard-open', vol: 0.4}, {t: A(9, 'Twice'), file: 'pop', vol: 0.6},
	{t: A(10, 'suya'), file: 'holy-choir', vol: 0.35},
	{t: A(11, 'enter'), file: 'ka-ching', vol: 0.45}, {t: A(11, 'question'), file: 'record-scratch', vol: 0.35},
	{t: A(12, 'letter'), file: 'pop', vol: 0.45},
	{t: A(13, 'climbing'), file: 'pot-boil', vol: 0.6},
	{t: A(14, 'snore'), file: 'pop', vol: 0.35},
	...[1, 2, 3].map((n) => ({t: A(15, 'Snore', n), file: 'pop', vol: 0.35})),
	{t: A(16), file: 'sad-trombone', vol: 0.3},
	{t: A(17, 'balcony'), file: 'pop', vol: 0.45}, {t: A(17, 'I'), file: 'sparkle', vol: 0.5},
	{t: sceneStart('balcony') + 0.1, file: 'gate-creak', vol: 0.4},
	{t: A(18, 'Listen'), file: 'pot-boil', vol: 0.4},
	{t: A(19, 'group'), file: 'bank-alert', vol: 0.45}, {t: A(19, 'Hide'), file: 'closet-burst', vol: 0.35}, {t: A(19, 'Cee'), file: 'pop', vol: 0.4},
	...['ladder', 'blender', 'slipper'].map((w) => ({t: A(20, w), file: 'pop', vol: 0.5})),
	{t: A(21) - 0.05, file: 'record-scratch', vol: 0.45},
	{t: A(22, 'shoes'), file: 'whoosh-ding', vol: 0.5},
	{t: E(23), file: 'sad-trombone', vol: 0.4},
	{t: A(24, 'group'), file: 'bank-alert', vol: 0.35},
	{t: A(26, 'admin'), file: 'closet-burst', vol: 0.5},
	{t: A(27, 'frying'), file: 'pop', vol: 0.45}, {t: A(27, 'lent'), file: 'record-scratch', vol: 0.35},
	{t: A(28, 'returned'), file: 'sparkle', vol: 0.45}, {t: A(28, 'wrong'), file: 'record-scratch', vol: 0.35},
	{t: A(29) - 0.05, file: 'cupboard-open', vol: 0.4}, {t: E(29, 0.05), file: 'closet-burst', vol: 0.45},
	{t: A(30, 'Yes'), file: 'pop', vol: 0.5}, {t: A(30, 'no'), file: 'pop', vol: 0.5},
	{t: TL.endCardStart, file: 'jingle', vol: 0.6},
];
const Layer: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>;
const Tint: React.FC<{c: string}> = ({c}) => <div style={{position: 'absolute', left: -200, top: -200, width: 2400, height: 1500, background: c}} />;

export const Ep07: React.FC = () => {
	const t = useCurrentFrame() / FPS;
	const cast = castAt(TL, ST, t);
	const cam = camAt(TL, ST, t, (who: Who, tt: number) => castAt(TL, ST, tt)[who]?.x ?? 960);
	const place = currentScene(TL, t).place;
	const b = bg(place);
	const shakeT = [A(1, 'shoes'), A(13, 'climbing'), A(21), A(26, 'admin'), E(29)].map((s) => t - s).find((d) => d >= 0 && d < 0.4);
	const shake = shakeT === undefined ? 0 : Math.sin(shakeT * 90) * 12 * (1 - shakeT / 0.4);
	const cee = cast.Cee as CastState | undefined;
	const flower = place === 'cold' || place === 'balcony' || place === 'after';
	const jx = cast.Jean?.x ?? 0;
	const steaming = (t >= A(2, 'Something') && t < E(2)) || (t >= A(13) && t < E(13, 0.4)) || (t >= A(18, 'Listen') && t < A(19, 'group'));
	const jeanHasSuya = t >= A(11);
	const mouth = (who: Who) => mouthAt(TL, who, t);
	return (
		<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
			<AbsoluteFill style={{transform: `translate(${960 + shake}px, 540px) scale(${cam.z}) translate(${-cam.fx}px, ${-(cam.fy ?? 540)}px)`, transformOrigin: '0 0'}}>
				{b === 'home' && <Home lamp={place !== 'lamp'} />}
				{b === 'kitchen' && <Kitchen />}
				{b === 'bed' && <CoupleBedroom />}
				{b === 'balcony' && <Balcony />}
				{(place === 'lamp' || place === 'bed') && <Tint c="rgba(20,24,48,0.32)" />}
				{place === 'lamp' && cee && (mouth('Cee') > 0 || t >= A(30)) && <Layer><circle cx={cee.x} cy={440} r={190} fill="#FFF3C4" opacity={0.55} /></Layer>}
				{flower && cee && <Layer><Petals t={t} x={cee.x} droop={place === 'after'} /></Layer>}
				{(['Jean', 'Cee'] as Who[]).map((who) => cast[who] && <Actor key={who} who={who} s={cast[who]!} mouth={mouth(who)} t={t} floor={b === 'bed' ? (who === 'Jean' ? 1090 : 1130) : 960} extra={who === 'Jean' ? {shoes: 'slippers'} : undefined} />)}
				{flower && cee && <Layer><PotBody t={t} x={cee.x} pose={cee.pose} /></Layer>}
				{place === 'lamp' && cee && <Layer><LampHat t={t} x={cee.x} lit={mouth('Cee') > 0 || t >= A(30)} /></Layer>}
				{b === 'bed' && <Blanket />}
				{place === 'kitchen' && cee && <Layer>{jeanHasSuya ? <Suya x={jx - 78} y={690} s={0.8} /> : <Suya x={cee.x} y={660} s={0.85} />}</Layer>}
				{steaming && <Layer><Steam t={t} x={jx} /></Layer>}
			</AbsoluteFill>
			<PlaceLabel tl={TL} t={t} names={PLACES} />
			<SecretMeter t={t} place={place} />
			<Cards t={t} />
			<Poll t={t} />
			<Captions tl={TL} t={t} gap={0.2} />
			<TitleCard t={t} />
			<EndCard t={t} />
			{TL.lines.map((l) => (
				<Sequence key={l.n} from={Math.round(l.start * FPS)} durationInFrames={Math.ceil((l.end - l.start) * FPS) + 3}>
					<Audio src={staticFile(`ep07/voice/${l.file}`)} trimBefore={Math.round(l.clip * FPS)} />
				</Sequence>
			))}
			{TL.scenes.map((s, i) => {
				const k = bg(s.place);
				return (
					<Sequence key={'amb' + i} from={Math.round(s.start * FPS)} durationInFrames={Math.max(1, Math.round((s.end - s.start) * FPS))}>
						<Audio src={staticFile(`sfx/${k === 'kitchen' ? 'kitchen-tone' : k === 'balcony' ? 'traffic' : 'room-tone'}.mp3`)} volume={k === 'balcony' ? 0.12 : 0.18} loop />
					</Sequence>
				);
			})}
			{SFX.map((f, i) => (
				<Sequence key={'fx' + i} from={Math.max(0, Math.round(f.t * FPS))}>
					<Audio src={staticFile(`sfx/${f.file}.mp3`)} volume={f.vol ?? 0.6} />
				</Sequence>
			))}
		</AbsoluteFill>
	);
};
