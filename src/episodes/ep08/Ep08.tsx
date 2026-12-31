// Episode 8: "The Lie Jar" — New Year rule: every lie costs one thousand naira. Cee starts paying in advance; Jean's wardrobe tells the truth.
import React from 'react';
import {AbsoluteFill, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {loadHouseFonts} from '../../fonts/fonts';
import script from '../../../episodes/ep08-the-lie-jar/script.json';
import timings from '../../../episodes/ep08-the-lie-jar/timings.json';
import {Audio, FPS, Who, Staging, Timeline, buildTimeline, at, castAt, mouthAt, camAt, currentScene, Actor, Captions, PlaceLabel, popIn} from '../../engine/engine';
import {Home, Kitchen, DressingCorner, Dining, DiningTable} from '../../backgrounds/backgrounds';
import {K, Jean, Cee} from '../../characters/characters';

loadHouseFonts();

const PAUSE: Record<number, number> = {1: 0.3, 3: 0.4, 4: 0.35, 5: 0.5, 6: 0.35, 9: 0.5, 10: 0.7, 11: 0.35, 13: 0.5, 14: 0.8, 15: 1.5, 16: 0.35, 17: 0.4, 18: 0.6, 19: 0.4, 20: 0.7, 22: 0.4, 23: 0.35, 24: 1.9, 25: 0.6, 27: 0.3, 28: 1.0, 29: 0.4, 32: 0.25, 33: 0.5, 34: 0.7, 35: 0.8};
const ESTABLISH: Record<number, number> = {2: 0.5, 10: 0.7, 14: 0.8, 21: 0.8, 26: 1.0};
export const TL: Timeline = buildTimeline(script.map((l: any) => ({...l, pause: PAUSE[l.n], establish: ESTABLISH[l.n]})), timings as any, {title: 1.6, establish: 0.6, gap: 0.22, endHold: 0.6, endCard: 5, cold: 1, trim: true});
export const EP08_FRAMES = Math.ceil(TL.duration * FPS);
const A = (line: number, word?: string, occ?: number, edge?: 'start' | 'end', offset?: number) => at(TL, {line, word, occ, edge, offset});
const E = (line: number, offset = 0) => A(line, undefined, undefined, 'end', offset);
const PLACES: Record<string, string> = {home: "New Year's morning", kitchen: 'The new soup', lunch: "12 o'clock", wardrobe: "Jean's wardrobe", night: 'That night'};
const bg = (p: string) => (p === 'cold' ? 'kitchen' : p === 'lunch' ? 'home' : p);

const TAPE_ON = E(14, 0.25), TAPE_OFF = A(17) - 0.05, BURST = E(24, 0.35), LID = A(33, 'There');

const ST: Staging = {
	speakerZoom: 1.14,
	sceneCast: {
		cold: {Jean: {x: 640, pose: 'bag', expr: 'confused', look: 1}, Cee: {x: 1180, pose: 'plead', expr: 'shocked', look: -1}},
		home: {Jean: {x: 620, pose: 'down', expr: 'neutral', look: 1}, Cee: {x: 1240, pose: 'down', expr: 'neutral', look: -1}},
		kitchen: {Jean: {x: 640, pose: 'bag', expr: 'sweet', look: 1}, Cee: {x: 1180, pose: 'down', expr: 'neutral', look: -1}},
		lunch: {Jean: {x: 560, pose: 'down', expr: 'neutral', look: 1}, Cee: {x: 1240, pose: 'down', expr: 'tired', look: -1}},
		wardrobe: {Cee: {x: 420, pose: 'point', expr: 'smug', look: 1}, Jean: {x: 860, pose: 'down', expr: 'neutral', look: -1}},
		night: {Jean: {x: 620, pose: 'down', expr: 'tired', look: 1}, Cee: {x: 1290, pose: 'down', expr: 'tired', look: -1}},
	},
	beats: {
		1: [{cam: {z: 1.55, fx: 1120, fy: 540}, cast: {Cee: {pose: 'cheer', expr: 'shocked'}}}, {at: 'let', cam: {z: 1.25, fx: 980, fy: 560}, cast: {Cee: {pose: 'plead', expr: 'shocked'}, Jean: {expr: 'shocked'}}}],
		2: [{cam: 'wide', cast: {Jean: {pose: 'up', expr: 'happy'}}}, {at: 'Nobody', cam: {z: 1.4, fx: 660, fy: 530}, cast: {Jean: {pose: 'stop', expr: 'annoyed'}}}, {at: 'One', occ: 1, cam: {z: 1.2, fx: 840, fy: 560}, cast: {Jean: {pose: 'present', expr: 'smug'}, Cee: {expr: 'confused'}}}, {at: 'inside', cam: {z: 1.75, fx: 900, fy: 640}, cast: {Jean: {pose: 'point', expr: 'smug'}}}],
		3: [{cam: {z: 1.5, fx: 1220, fy: 520}, cast: {Cee: {pose: 'shrug', expr: 'smug'}}}, {at: 'never', cast: {Cee: {pose: 'cheer', expr: 'happy'}}}, {at: 'life', cam: 'wide', cast: {Jean: {pose: 'crossed', expr: 'annoyed'}}}],
		4: [{cam: {z: 1.6, fx: 650, fy: 520}, cast: {Jean: {pose: 'present', expr: 'sweet'}}}],
		5: [{cam: {z: 1.6, fx: 1220, fy: 510}, cast: {Cee: {pose: 'plead', expr: 'shocked'}, Jean: {expr: 'smug'}}}, {at: 'jar', cam: {z: 1.3, fx: 1060, fy: 570}}],
		6: [{cam: {z: 1.3, fx: 1180, fy: 540}, cast: {Cee: {pose: 'phone', expr: 'happy', look: 1}}}, {at: 'road', cam: {z: 1.55, fx: 1230, fy: 520}}, {at: 'Serious', cam: 'wide', cast: {Cee: {pose: 'phone', expr: 'tired', look: 1}, Jean: {pose: 'hip', expr: 'annoyed'}}}],
		7: [{cam: {z: 1.5, fx: 660, fy: 520}, cast: {Jean: {pose: 'hip', expr: 'annoyed'}, Cee: {pose: 'phone', expr: 'shocked', look: 0}}}, {at: 'sofa', cam: 'wide', cast: {Jean: {pose: 'point', expr: 'annoyed'}}}],
		8: [{cam: {z: 1.5, fx: 1220, fy: 520}, cast: {Cee: {pose: 'shrug', expr: 'sad'}}}, {at: 'small', cast: {Cee: {pose: 'plead', expr: 'sweet'}}}],
		9: [{cam: {z: 1.3, fx: 740, fy: 540}, cast: {Jean: {pose: 'stop', expr: 'smug'}}}, {at: 'Traffic', cast: {Jean: {pose: 'point', expr: 'smug'}, Cee: {expr: 'sad'}}}, {at: 'that', cam: 'wide', cast: {Jean: {pose: 'hip', expr: 'annoyed'}, Cee: {pose: 'cheer', expr: 'shocked'}}}, {at: 'Three', cam: {z: 1.7, fx: 940, fy: 630}, cast: {Jean: {pose: 'present', expr: 'happy'}, Cee: {pose: 'facepalm', expr: 'tired'}}}],
		10: [{cam: 'wide', cast: {Jean: {expr: 'happy'}}}, {at: 'soup', cam: {z: 1.75, fx: 700, fy: 620}}, {at: 'Be', cam: {z: 1.3, fx: 860, fy: 550}, cast: {Jean: {x: 760, expr: 'sweet'}, Cee: {expr: 'shocked'}}}],
		11: [{cam: {z: 1.6, fx: 1150, fy: 520}, cast: {Cee: {pose: 'cheer', expr: 'shocked'}, Jean: {expr: 'shocked'}}}, {at: 'let', cam: {z: 1.2, fx: 1000, fy: 560}, cast: {Cee: {pose: 'plead', expr: 'shocked'}}}],
		12: [{cam: {z: 1.55, fx: 780, fy: 520}, cast: {Jean: {expr: 'confused'}, Cee: {pose: 'plead', expr: 'sweet'}}}, {at: 'anything', cast: {Jean: {expr: 'annoyed'}}}],
		13: [{cam: {z: 1.2, fx: 1040, fy: 560}, cast: {Cee: {pose: 'plead', expr: 'sweet'}, Jean: {expr: 'annoyed'}}}, {at: 'delicious', cam: {z: 1.4, fx: 1140, fy: 540}, cast: {Cee: {pose: 'cheer', expr: 'tired', look: 0}}}, {at: 'wonderful', cam: {z: 1.6, fx: 1150, fy: 520}, cast: {Cee: {pose: 'cheer', expr: 'sad', look: 0}}}, {at: 'Keep', cam: 'wide', cast: {Cee: {x: 1330, pose: 'point', expr: 'tired', flip: true}, Jean: {expr: 'angry'}}}],
		14: [{cam: {z: 1.3, fx: 1180, fy: 540}, cast: {Cee: {pose: 'shrug', expr: 'tired', look: 0}, Jean: {hidden: true}}}, {at: 'New', cam: {z: 1.5, fx: 1220, fy: 520}, cast: {Cee: {pose: 'point', expr: 'smug', look: 0}}}, {at: 'cannot', cam: {z: 1.75, fx: 1240, fy: 500}, cast: {Cee: {pose: 'plead', expr: 'happy', look: 0}}}],
		15: [{cam: 'wide', cast: {Jean: {hidden: false, pose: 'point', expr: 'confused'}, Cee: {pose: 'down', expr: 'happy'}}}, {at: 'Fine', cam: {z: 1.4, fx: 640, fy: 530}, cast: {Jean: {pose: 'crossed', expr: 'smug'}}}, {at: 'Are', cam: {z: 1.2, fx: 860, fy: 550}, cast: {Jean: {x: 700, pose: 'chest', expr: 'sweet'}, Cee: {expr: 'neutral'}}}, {at: 'mother', cam: {z: 1.7, fx: 1240, fy: 500}, cast: {Cee: {expr: 'shocked', look: -1}}}, {at: 'three', cam: {z: 1.95, fx: 1240, fy: 490}, cast: {Cee: {expr: 'shocked', look: 0}}}],
		16: [{cam: {z: 1.5, fx: 720, fy: 520}, cast: {Jean: {pose: 'stop', expr: 'smug'}, Cee: {expr: 'shocked'}}}, {at: 'One', cam: {z: 1.2, fx: 960, fy: 560}, cast: {Jean: {pose: 'present', expr: 'happy'}}}],
		17: [{cam: {z: 1.8, fx: 1240, fy: 490}, cast: {Cee: {pose: 'angry', expr: 'shocked'}, Jean: {expr: 'shocked'}}}],
		18: [{cam: {z: 1.35, fx: 760, fy: 540}, cast: {Jean: {pose: 'up', expr: 'happy'}}}, {at: 'only', cast: {Jean: {pose: 'chest', expr: 'happy'}}}, {at: 'test', cam: 'wide', cast: {Cee: {pose: 'down', expr: 'confused'}}}],
		19: [{cam: {z: 1.9, fx: 1240, fy: 490}, cast: {Cee: {pose: 'point', expr: 'smug'}, Jean: {expr: 'shocked'}}}],
		20: [{cam: {z: 1.55, fx: 740, fy: 520}, cast: {Jean: {pose: 'stop', expr: 'shocked'}}}, {at: 'exam', cam: 'wide', cast: {Jean: {pose: 'present', expr: 'sweet', look: 0}, Cee: {pose: 'cheer', expr: 'happy'}}}],
		21: [{cam: {z: 1.15, fx: 800, fy: 560}}, {at: 'red', cam: {z: 1.5, fx: 580, fy: 500}, cast: {Jean: {expr: 'shocked', look: 0}}}, {at: 'new', cam: {z: 1.3, fx: 660, fy: 540}}],
		22: [{cam: {z: 1.55, fx: 850, fy: 520}, cast: {Jean: {pose: 'chest', expr: 'shocked', look: 0}}}, {at: 'years', cast: {Jean: {pose: 'present', expr: 'sweet', look: 0}}}],
		23: [{cam: {z: 1.75, fx: 590, fy: 520}, cast: {Cee: {expr: 'happy'}}}, {at: 'And', cam: 'wide', cast: {Cee: {expr: 'smug'}, Jean: {expr: 'shocked', look: 1}}}],
		24: [{cam: {z: 1.55, fx: 860, fy: 520}, cast: {Jean: {pose: 'stop', expr: 'shocked', look: 0}}}, {at: 'swear', cam: 'wide', cast: {Jean: {pose: 'chest', expr: 'sweet', look: 0}}}, {at: BURST - A(24) + 0.1, cast: {Jean: {pose: 'up', expr: 'shocked', look: 1}, Cee: {pose: 'cheer', expr: 'shocked', look: 1}}}],
		25: [{cam: {z: 1.5, fx: 840, fy: 560}, cast: {Jean: {pose: 'phone', expr: 'sad', look: -1}, Cee: {pose: 'cheer', expr: 'shocked'}}}],
		26: [{cam: 'wide'}, {at: 'We', cam: {z: 1.3, fx: 1100, fy: 540}, cast: {Cee: {pose: 'shrug', expr: 'tired', look: 0}}}, {at: 'broke', cam: {z: 1.55, fx: 1260, fy: 510}, cast: {Cee: {pose: 'facepalm', expr: 'tired'}}}],
		27: [{cam: {z: 1.45, fx: 680, fy: 520}, cast: {Jean: {pose: 'chest', expr: 'sweet'}, Cee: {expr: 'neutral'}}}, {at: "don't", cast: {Jean: {pose: 'stop', expr: 'sweet', look: 0}}}],
		28: [{cam: {z: 1.45, fx: 1240, fy: 520}, cast: {Cee: {pose: 'plead', expr: 'sweet'}}}, {at: 'Money', cast: {Cee: {pose: 'shrug', expr: 'smug', look: 0}}}, {at: 1.9 + 0.4, cam: {z: 1.35, fx: 950, fy: 600}, cast: {Cee: {pose: 'down', expr: 'tired', look: -1}, Jean: {expr: 'tired', look: 1}}}],
		29: [{cam: {z: 1.2, fx: 950, fy: 560}, cast: {Jean: {pose: 'present', expr: 'tired'}, Cee: {pose: 'down', expr: 'sad'}}}],
		30: [{cam: {z: 1.4, fx: 1230, fy: 530}, cast: {Cee: {pose: 'plead', expr: 'sad'}}}, {at: 'miss', cam: {z: 1.7, fx: 1280, fy: 500}, cast: {Cee: {pose: 'plead', expr: 'sweet'}}}],
		31: [{cam: {z: 1.5, fx: 670, fy: 520}, cast: {Jean: {pose: 'chest', expr: 'sad'}}}, {at: 'you', cast: {Jean: {pose: 'chest', expr: 'sweet'}, Cee: {pose: 'cheer', expr: 'happy'}}}, {at: 'singer', cam: 'wide'}],
		32: [{cam: {z: 1.45, fx: 1240, fy: 530}, cast: {Cee: {pose: 'plead', expr: 'happy'}}}, {at: 'every', cast: {Cee: {pose: 'cheer', expr: 'happy'}}}],
		33: [{cam: {z: 1.6, fx: 650, fy: 510}, cast: {Jean: {pose: 'up', expr: 'happy'}, Cee: {expr: 'happy'}}}, {at: 'There', cam: {z: 1.35, fx: 1040, fy: 600}, cast: {Jean: {pose: 'present', expr: 'happy'}, Cee: {expr: 'shocked'}}}, {at: 'left', cam: {z: 1.9, fx: 1290, fy: 490}, cast: {Cee: {expr: 'shocked', look: 0}}}],
		34: [{cam: {z: 1.3, fx: 1100, fy: 550}, cast: {Cee: {pose: 'angry', expr: 'shocked'}, Jean: {expr: 'annoyed'}}}, {at: 'let', cam: 'wide', cast: {Cee: {pose: 'plead', expr: 'shocked'}, Jean: {pose: 'hip', expr: 'annoyed'}}}],
		35: [{cam: 'wide', cast: {Jean: {pose: 'point', expr: 'smug', look: 0}, Cee: {pose: 'plead', expr: 'tired', look: 0}}}, {at: 'honest', cast: {Jean: {pose: 'present', expr: 'happy', look: 0}}}],
	},
};

// ── the jar: every payment is [when, new total, who pays] ──
type Pay = [number, number, Who];
const advance: Pay[] = Array.from({length: 10}).map((_, i) => [A(11, 'pay') + i * ((A(13, 'Keep') - A(11, 'pay')) / 9), 5000 + i * 1000, 'Cee']);
const PAYS: Pay[] = [
	[E(4, 0.2), 1000, 'Cee'], [A(9, 'one'), 2000, 'Cee'], [A(9, 'two'), 3000, 'Cee'], [A(9, 'Three'), 4000, 'Cee'], ...advance,
	[E(16, 0.05), 15000, 'Cee'], [E(20, 0.15), 16000, 'Jean'], [E(22, 0.05), 17000, 'Jean'], [E(24, 0.05), 18000, 'Jean'], [E(25, 0.15), 58000, 'Jean'],
	[E(29, 0.0), 59000, 'Jean'], [E(29, 0.2), 60000, 'Cee'], [A(34, 'pay'), 61000, 'Cee'], [E(34, 0.12), 62000, 'Cee'], [E(34, 0.3), 63000, 'Cee'],
];
const FLY = 0.38; // seconds a note is in the air
const total = (t: number) => { let v = 0; for (const [w, n] of PAYS) if (t >= w + FLY) v = n; return v; };
const JAR: Record<string, [number, number, number]> = {cold: [905, 632, 0.9], home: [930, 716, 1.15], kitchen: [905, 632, 0.9], lunch: [930, 716, 1.15], wardrobe: [645, 716, 1], night: [815, 762, 1.1]};
const naira = (n: number) => '₦' + n.toLocaleString('en-US');

const Note: React.FC<{x: number; y: number; rot?: number; s?: number; c?: string}> = ({x, y, rot = 0, s = 1, c = '#8CC58F'}) => (
	<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><rect x={-38} y={-19} width={76} height={38} rx={4} fill={c} stroke={K} strokeWidth={4} /><circle r={10} fill="#F7EEDC" stroke={K} strokeWidth={3} /><path d="M-28 -9 L-20 -9 M20 9 L28 9" stroke={K} strokeWidth={3} /></g>
);
const Jar: React.FC<{x: number; y: number; s?: number; n: number; bump?: number}> = ({x, y, s = 1, n, bump = 0}) => {
	const notes = n <= 0 ? 0 : Math.min(15, Math.round(n < 20000 ? n / 1500 + 1 : 13 + n / 30000));
	return (
		<g transform={`translate(${x},${y}) scale(${s * (1 + bump * 0.08)},${s * (1 - bump * 0.06)})`}>
			<path d="M-70 -4 Q-84 -10 -84 -34 L-84 -140 Q-84 -168 -58 -176 L58 -176 Q84 -168 84 -140 L84 -34 Q84 -10 70 -4 Z" fill="#E3F4FA" stroke={K} strokeWidth={6} strokeLinejoin="round" />
			{Array.from({length: notes}).map((_, i) => <Note key={i} x={-34 + (i % 3) * 34} y={-26 - Math.floor(i / 3) * 27} rot={((i * 47) % 60) - 30} s={0.9} c={['#8CC58F', '#E8A7B8', '#9EC9F0'][(i * 2) % 3]} />)}
			<rect x={-66} y={-200} width={132} height={26} rx={8} fill="#F4D35E" stroke={K} strokeWidth={6} />
			<rect x={-76} y={-132} width={152} height={82} rx={8} fill="#FFFDF4" stroke={K} strokeWidth={5} />
			<text x={0} y={-101} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={31} fill="#D8403A">LIE JAR</text>
			<text x={0} y={-63} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={33} fill={K}>{naira(n)}</text>
			<path d="M-68 -146 L-68 -138" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
		</g>
	);
};
const Stool: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g><path d={`M${x - 60} ${y} L${x - 84} 936 M${x + 60} ${y} L${x + 84} 936 M${x - 74} ${y + 130} L${x + 74} ${y + 130}`} stroke={K} strokeWidth={22} strokeLinecap="round" /><path d={`M${x - 60} ${y} L${x - 84} 936 M${x + 60} ${y} L${x + 84} 936 M${x - 74} ${y + 130} L${x + 74} ${y + 130}`} stroke="#C99A55" strokeWidth={12} strokeLinecap="round" /><rect x={x - 120} y={y} width={240} height={26} rx={12} fill="#D9AE6B" stroke={K} strokeWidth={5} /></g>
);
const Soup: React.FC<{x: number; y: number; t: number; s?: number}> = ({x, y, t, s = 1}) => (
	<g transform={`translate(${x},${y}) scale(${s})`}>
		{[-84, 84].map((dx, i) => { const p = (t * 0.7 + i / 2) % 1; return <path key={dx} d={`M${dx * (1 + p * 0.5)} ${-30 - p * 40} q-14 -16 0 -32 q14 -16 0 -32`} stroke="#A9C94C" strokeWidth={8} fill="none" strokeLinecap="round" opacity={(1 - p) * 0.9} />; })}
		<path d="M62 -8 L80 -48 M80 -48 Q58 -62 64 -80 Q82 -72 86 -54 Q102 -68 116 -64 Q110 -44 80 -48" fill="#9FB4C8" stroke={K} strokeWidth={5} strokeLinejoin="round" />
		<ellipse cx={0} cy={0} rx={96} ry={24} fill="#7FA32E" stroke={K} strokeWidth={5} />
		{[-52, -14, 26].map((dx, i) => <circle key={dx} cx={dx} cy={-4 - Math.abs(Math.sin(t * 4 + i * 2)) * 9} r={11 + i * 2} fill="#A9C94C" stroke={K} strokeWidth={4} />)}
		<path d="M-98 0 Q-90 78 -40 84 L40 84 Q90 78 98 0 Q0 46 -98 0 Z" fill="#F7EEDC" stroke={K} strokeWidth={5} strokeLinejoin="round" />
		<path d="M-78 42 Q0 74 78 42" stroke="#3E6FB0" strokeWidth={7} fill="none" />
	</g>
);
const Pot: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => {
	const p = t - LID, up = p < 0 ? Math.abs(Math.sin(t * 9)) * 3 : 0;
	return (
		<g transform={`translate(${x},${y})`}>
			{p >= 0 && <><ellipse cx={0} cy={-150} rx={112} ry={26} fill="#7FA32E" stroke={K} strokeWidth={6} />{[-70, -30, 14, 60].map((dx, i) => <circle key={dx} cx={dx} cy={-160 - Math.abs(Math.sin(t * 5 + i * 1.7)) * 26} r={16 + (i % 2) * 9} fill="#A9C94C" stroke={K} strokeWidth={5} />)}<path d="M20 -160 L36 -230 M36 -230 Q6 -250 14 -272 Q36 -262 42 -238 Q62 -256 82 -250 Q74 -226 36 -230" fill="#9FB4C8" stroke={K} strokeWidth={6} strokeLinejoin="round" /></>}
			<path d="M-116 -110 L-150 -110 L-150 -80 L-116 -80 M116 -110 L150 -110 L150 -80 L116 -80" fill="none" stroke={K} strokeWidth={13} strokeLinejoin="round" />
			<path d="M-118 -150 L118 -150 L106 -14 Q104 0 88 0 L-88 0 Q-104 0 -106 -14 Z" fill="#5A6478" stroke={K} strokeWidth={6} strokeLinejoin="round" />
			{p >= 0 && <path d="M-118 -150 Q0 -118 118 -150 L116 -128 Q98 -118 92 -84 Q84 -70 76 -88 Q60 -118 0 -116 Q-50 -116 -60 -70 Q-70 -54 -80 -74 Q-86 -118 -117 -128 Z" fill="#7FA32E" stroke={K} strokeWidth={5} strokeLinejoin="round" />}
			<text x={0} y={-30} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={36} fill="#F4D35E">SOUP</text>
			{p < 1.1 && <g transform={p < 0 ? `translate(0,${-up})` : `translate(${-p * 60},${-p * 1300}) rotate(${p * 320})`}><path d="M-124 -150 Q0 -206 124 -150 Z" fill="#7A869C" stroke={K} strokeWidth={6} strokeLinejoin="round" /><circle cx={0} cy={-188} r={13} fill="#F4D35E" stroke={K} strokeWidth={5} /></g>}
		</g>
	);
};
const RedShoe: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
	<g transform={`translate(${x},${y})`}>
		{[14, 0].map((d) => <path key={d} transform={`translate(${d * 3.2 + 6},${-d * 3 - 6}) scale(1.75)`} d="M46 17 Q34 3 15 0 Q-4 12 -20 -18 L-37 -27 Q-44 -10 -37 6 L-40 31 L-32 31 L-26 8 Q-10 3 6 17 Z" fill="#E2574C" stroke={K} strokeWidth={4} strokeLinejoin="round" />)}
		<g transform={`translate(-40,40) rotate(${Math.sin(t * 5) * 10})`}><path d="M0 -20 L0 14" stroke={K} strokeWidth={4} /><path d="M-52 14 L52 14 L52 78 L-52 78 Z" fill="#F4D35E" stroke={K} strokeWidth={5} /><text x={0} y={44} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={28} fill="#D8403A">NEW!</text><text x={0} y={70} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={23} fill={K}>₦25,000</text></g>
	</g>
);

// ── the shoe avalanche ──
const rnd = (i: number, k: number) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
const SHOE_C = ['#E2574C', '#7E5FA8', '#F4C430', '#2E7D4F', '#E3708F', '#3E6FB0', '#FFFDF4', '#E8762D'];
const Avalanche: React.FC<{t: number}> = ({t}) => (
	<g>
		{Array.from({length: 84}).map((_, i) => {
			const p = Math.min(1, (t - BURST - i * 0.012) / 0.62);
			const tx = 1370 + (rnd(i, 1) - 0.5) * 880, h = 250 * Math.max(0, 1 - Math.pow(Math.abs(tx - 1370) / 470, 1.6));
			const ty = 925 - (i / 84) * h - rnd(i, 2) * 20, sx = 1200 + rnd(i, 3) * 340, sy = 330 + rnd(i, 4) * 480;
			if (p <= 0) return t >= BURST ? <Shoe key={i} x={sx} y={sy} r={rnd(i, 5) * 90 - 45} c={SHOE_C[i % 8]} heel={i % 5 > 1} /> : null;
			return <Shoe key={i} x={sx + (tx - sx) * p} y={sy + (ty - sy) * p * p - Math.sin(p * Math.PI) * 130} r={rnd(i, 5) * 90 - 45 + (1 - p) * 300} c={SHOE_C[i % 8]} heel={i % 5 > 1} />;
		})}
	</g>
);
const Shoe: React.FC<{x: number; y: number; r: number; c: string; heel: boolean}> = ({x, y, r, c, heel}) => (
	<g transform={`translate(${x},${y}) rotate(${r}) scale(1.5)`}><path d={heel ? 'M46 17 Q34 3 15 0 Q-4 12 -20 -18 L-37 -27 Q-44 -10 -37 6 L-40 31 L-32 31 L-26 8 Q-10 3 6 17 Z' : 'M-40 14 Q-38 -12 -16 -14 Q-6 0 20 0 Q38 2 40 14 Z'} fill={c} stroke={K} strokeWidth={4} strokeLinejoin="round" />{!heel && <path d="M-40 14 L40 14 L38 22 L-38 22 Z M-8 -6 L-2 -14 M2 -2 L8 -10" fill="#fff" stroke={K} strokeWidth={4} strokeLinejoin="round" />}</g>
);

const Tape: React.FC<{t: number; x: number; dy: number}> = ({t, x, dy}) => {
	if (t < TAPE_ON || t > TAPE_OFF + 0.6) return null;
	const p = Math.max(0, t - TAPE_OFF), s = t < TAPE_ON + 0.25 ? popIn((t - TAPE_ON) / 0.25) : 1;
	return <g transform={`translate(${x - p * 700},${508 + dy - p * 300 + p * p * 900}) rotate(${-4 + p * 700}) scale(${s})`}><path d="M-44 -15 L-38 -9 L-44 -3 L-38 4 L-44 11 L-40 16 L44 16 L38 9 L44 3 L38 -4 L44 -11 L40 -15 Z" fill="#B9C0CC" stroke={K} strokeWidth={4} strokeLinejoin="round" /><path d="M-26 -4 L24 -4" stroke="#DCE1E8" strokeWidth={5} strokeLinecap="round" /></g>;
};
const Sweat: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
	<g>{[-1, 1].map((d) => [0, 1].map((i) => { const p = (t * 1.5 + i / 2 + (d > 0 ? 0.25 : 0)) % 1; return <path key={d + '' + i} transform={`translate(${x + d * (56 + p * 40)},${y - 40 - Math.sin(p * 3.14) * 50 + p * 60})`} d="M0 -14 Q11 4 0 10 Q-11 4 0 -14 Z" fill="#9EC9F0" stroke={K} strokeWidth={3.5} />; }))}</g>
);

// ── cards ──
const Pop: React.FC<{t: number; a: number; b: number; children: React.ReactNode; top?: number; left?: number; right?: number; rot?: number}> = ({t, a, b, children, top = 60, left, right, rot = -3}) => {
	if (t < a - 0.05 || t > b) return null;
	const s = popIn((t - a + 0.05) / 0.32) * (t > b - 0.2 ? Math.max(0, (b - t) / 0.2) : 1);
	return <div style={{position: 'absolute', top, left, right}}><div style={{transform: `scale(${s}) rotate(${rot}deg)`}}>{children}</div></div>;
};
const card: React.CSSProperties = {background: '#FFFDF4', border: `6px solid ${K}`, boxShadow: '0 10px 0 rgba(0,0,0,.28)', fontFamily: 'Fredoka', fontWeight: 600, color: K, borderRadius: 20, whiteSpace: 'nowrap'};
const red = '#D8403A', green = '#3F8A33';
const Row: React.FC<{on: boolean; size?: number; children: React.ReactNode}> = ({on, size = 46, children}) => <div style={{fontSize: size, lineHeight: 1.35, opacity: on ? 1 : 0}}>{children}</div>;
const Head: React.FC<{c?: string; children: React.ReactNode}> = ({c = red, children}) => <div style={{fontSize: 46, fontWeight: 700, color: c}}>{children}</div>;

const Cards: React.FC<{t: number}> = ({t}) => (
	<>
		<Pop t={t} a={A(2, 'One', 1)} b={E(2, 0.3)} left={690} top={60} rot={2}><div style={{...card, padding: '16px 44px', textAlign: 'center', background: '#F4D35E'}}><Head>HOUSE RULE</Head><div style={{fontSize: 76, fontWeight: 700, lineHeight: 1.1}}>1 lie = {t >= A(2, 'thousand') ? '₦1,000' : '…'}</div></div></Pop>
		<Pop t={t} a={A(3, 'never')} b={A(4) + 0.3} left={90} top={80} rot={-3}><div style={{...card, padding: '14px 40px', fontSize: 60}}>Lies told today: <b style={{color: red}}>{t >= A(3, 'life') ? 1 : 0}</b></div></Pop>
		<Pop t={t} a={A(6, 'road')} b={E(7, 0.25)} left={80} top={70} rot={-3}><div style={{...card, padding: '14px 36px'}}><Head c="#3E6FB0">CEE'S LOCATION</Head><Row on>Says: <b>on the road</b></Row><Row on={t >= A(7, 'front')}>Map says: <b style={{color: red}}>carpet</b></Row></div></Pop>
		<Pop t={t} a={A(9, 'one')} b={E(9, 0.4)} left={80} top={60} rot={-3}><div style={{...card, padding: '14px 40px'}}><Head>RECEIPT</Head><Row on>"On the road" <b>₦1,000</b></Row><Row on={t >= A(9, 'two')}>"Traffic" <b>₦1,000</b></Row><Row on={t >= A(9, 'Three')}>"My brother" <b>₦1,000</b></Row></div></Pop>
		<Pop t={t} a={A(10, 'soup')} b={E(10, 0.6)} left={80} top={60} rot={-3}><div style={{...card, padding: '14px 40px'}}><Head c={green}>JEAN'S NEW SOUP</Head><Row on={t >= A(10, 'soup', 1, 'end')}>Okra + cornflakes</Row><Row on={t >= A(10, 'Be')}>+ one full sardine</Row><Row on={t >= A(10, 'How')}>+ love</Row></div></Pop>
		<Pop t={t} a={A(13, 'advance')} b={E(13, 0.4)} left={80} top={60} rot={-3}><div style={{...card, padding: '14px 40px'}}><Head c="#3E6FB0">TRANSLATION</Head><Row on={t >= A(13, 'delicious')}>"Delicious" = call a doctor</Row><Row on={t >= A(13, 'wonderful')}>"Wonderful" = I wonder what it is</Row></div></Pop>
		<Pop t={t} a={A(14, 'wallet')} b={A(14, 'New') - 0.05} left={130} top={90} rot={-4}><div style={{...card, padding: '18px 40px', textAlign: 'center'}}><Wallet t={t} /><div style={{fontSize: 48}}>Balance: <b style={{color: red}}>₦0</b></div></div></Pop>
		<Pop t={t} a={A(14, 'New')} b={E(14, 0.5)} left={110} top={90} rot={-3}><div style={{...card, padding: '14px 40px'}}><Head c={green}>THE PERFECT PLAN</Head><Row on={t >= A(14, 'man')}>No talking</Row><Row on={t >= A(14, 'cannot')}>= no lying</Row><Row on={t >= A(14, 'lie')}>= <b>no paying!</b></Row></div></Pop>
		<Pop t={t} a={A(15, 'mother')} b={A(16) - 0.05} left={80} top={70} rot={-3}><div style={{...card, padding: '14px 40px', textAlign: 'center', fontSize: 46}}>Mummy's visit<div style={{fontSize: 96, fontWeight: 700, lineHeight: 1.05, color: red}}>{t >= A(15, 'three') ? '3 MONTHS' : '…'}</div></div></Pop>
		<Pop t={t} a={A(16, 'One')} b={E(16, 0.45)} right={80} top={70} rot={3}><div style={{...card, padding: '14px 40px'}}><Head>PAID FROM</Head><Row on>Emergency sock money</Row></div></Pop>
		<Pop t={t} a={A(19, 'lied')} b={E(20, 0.6)} left={90} top={80} rot={-4}><div style={{...card, padding: '14px 44px', textAlign: 'center'}}><Head c="#8A6FC0">JEAN'S LIES</Head><div style={{fontSize: 110, fontWeight: 700, lineHeight: 1, color: red}}>1</div>{t >= A(20, 'exam') && <div style={{fontSize: 40}}>(exam fee: ₦1,000)</div>}</div></Pop>
		<Pop t={t} a={A(22, 'years')} b={A(23, 'And') - 0.05} right={110} top={60} rot={3}><div style={{...card, padding: '14px 40px'}}><Head>SHOE RECEIPT</Head><Row on>Red heels, 1 pair</Row><Row on={t >= A(23, 'tag')}>Bought: <b style={{color: red}}>yesterday</b></Row></div></Pop>
		<Pop t={t} a={BURST + 0.9} b={E(25, 0.6)} right={110} top={70} rot={3}><div style={{...card, padding: '14px 40px', textAlign: 'center'}}><Head>HIDDEN PAIRS</Head><div style={{fontSize: 110, fontWeight: 700, lineHeight: 1}}>{Math.round(40 * Math.min(1, Math.max(0, (t - BURST - 0.9) / 0.8)))}</div>{t >= A(25) && <div style={{fontSize: 46}}>Fine: <b style={{color: red}}>₦40,000</b></div>}</div></Pop>
		<Pop t={t} a={A(28, 'means')} b={E(29, 0.7)} left={90} top={60} rot={-3}><div style={{...card, padding: '14px 40px'}}><Head>LIE DETECTED</Head><Row on={t >= E(28, 0.3)}>Jean: "I don't want it"</Row><Row on={t >= E(28, 0.6)}>Cee: "Means nothing"</Row></div></Pop>
		<Pop t={t} a={A(31, 'singer')} b={A(32, 'eat') + 0.1} right={90} top={60} rot={3}><div style={{...card, padding: '14px 40px'}}><Head c={green}>PEACE RETURNS</Head><Row on>Cee's singing: <b>"wonderful"</b></Row><Row on={t >= A(32, 'soup')}>Jean's soup: <b>"every day"</b></Row></div></Pop>
	</>
);
const Wallet: React.FC<{t: number}> = ({t}) => (
	<svg width={300} height={190} viewBox="0 0 300 190"><path d="M30 80 L60 20 L250 20 L270 80 Z" fill="#6E4630" stroke={K} strokeWidth={6} strokeLinejoin="round" /><rect x={20} y={76} width={260} height={104} rx={14} fill="#8A5A3C" stroke={K} strokeWidth={6} /><path d="M36 92 L264 92" stroke="#C99A55" strokeWidth={4} strokeDasharray="12 8" />
		<g transform={`translate(${150 + Math.sin(t * 3) * 60},${44 + Math.sin(t * 7) * 14})`}><ellipse cx={-12} cy={-6} rx={13} ry={9 + Math.sin(t * 24) * 6} fill="#F7EEDC" stroke={K} strokeWidth={3} /><ellipse cx={12} cy={-6} rx={13} ry={9 + Math.sin(t * 24) * 6} fill="#F7EEDC" stroke={K} strokeWidth={3} /><ellipse rx={4} ry={12} fill={K} /></g></svg>
);

const Poll: React.FC<{t: number}> = ({t}) => {
	if (t < A(35, 'honest') - 0.05 || t >= TL.endCardStart) return null;
	const tag = (label: string, c: string, a: number, rot: number) => <div style={{...card, background: c, color: '#fff', fontSize: 92, fontWeight: 700, padding: '8px 54px 14px', transform: `scale(${popIn((t - a) / 0.35)}) rotate(${rot}deg)`}}>{label}</div>;
	return <div style={{position: 'absolute', left: 0, right: 0, top: 60, display: 'flex', justifyContent: 'center', gap: 60}}>{tag('HONEST', '#3E6FB0', A(35, 'honest'), -4)}{tag('PEACEFUL', '#E8762D', A(35, 'peaceful'), 4)}</div>;
};

const Rain: React.FC<{p: number; n?: number}> = ({p, n = 22}) => <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>{Array.from({length: n}).map((_, i) => <Note key={i} x={60 + ((i * 397) % 1800)} y={((i * 211) % 1200) + p * (190 + (i % 4) * 70) - 160} rot={i * 40 + p * 90} s={1.5} c={['#8CC58F', '#E8A7B8', '#9EC9F0'][i % 3]} />)}</svg>;
const TitleCard: React.FC<{t: number}> = ({t}) => {
	const p = t - TL.titleStart;
	if (p < 0 || t >= TL.titleEnd) return null;
	const out = t > TL.titleEnd - 0.25 ? (t - (TL.titleEnd - 0.25)) / 0.25 : 0;
	const s = popIn((p + 0.1) / 0.35);
	return (
		<AbsoluteFill style={{background: '#2E7D4F', opacity: 1 - out}}>
			<Rain p={p} />
			<svg width={1920} height={1080} style={{position: 'absolute'}}><Jar x={1490} y={960} s={3.6 * s} n={18000} /></svg>
			<div style={{position: 'absolute', left: 150, top: 270, transform: `scale(${s})`, transformOrigin: 'left center'}}>
				<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 56, color: '#F4D35E', WebkitTextStroke: `10px ${K}`, paintOrder: 'stroke fill'}}>Family Style Funnies</div>
				<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 230, lineHeight: 0.98, color: '#fff', WebkitTextStroke: `26px ${K}`, paintOrder: 'stroke fill', transform: 'rotate(-3deg)'}}>THE<br />LIE JAR</div>
			</div>
		</AbsoluteFill>
	);
};
const EndCard: React.FC<{t: number}> = ({t}) => {
	if (t < TL.endCardStart) return null;
	const p = t - TL.endCardStart;
	return (
		<AbsoluteFill style={{background: '#2C3247', alignItems: 'center', opacity: Math.min(1, p / 0.3)}}>
			<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 110, color: '#fff', marginTop: 90, transform: `scale(${popIn(p / 0.4)})`}}>Family Style Funnies</div>
			<div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 50, color: '#F4D35E', marginTop: 20, transform: `scale(${popIn((p - 0.4) / 0.4)})`}}>Subscribe. It is free, and that is not a lie!</div>
			<div style={{position: 'absolute', left: 150, bottom: 0}}><Jean height={460} pose="present" expr="happy" look={1} shoes="slippers" /></div>
			<div style={{position: 'absolute', right: 120, bottom: 0}}><Cee height={500} pose="plead" expr="tired" look={-1} /></div>
		</AbsoluteFill>
	);
};

type Fx = {t: number; file: string; vol?: number};
const SFX: Fx[] = [
	{t: A(1, 'pay'), file: 'ka-ching', vol: 0.5}, {t: TL.titleStart, file: 'whoosh-ding', vol: 0.6},
	{t: A(2, 'One', 1), file: 'pop', vol: 0.45}, {t: A(2, 'inside'), file: 'sparkle', vol: 0.4},
	{t: A(3, 'never'), file: 'pop', vol: 0.4}, {t: A(3, 'life', 1, 'end'), file: 'record-scratch', vol: 0.35},
	{t: A(6) - 0.35, file: 'bank-alert', vol: 0.4}, {t: A(6, 'Serious'), file: 'car-horn', vol: 0.3}, {t: A(7, 'front'), file: 'pop', vol: 0.45},
	{t: A(10, 'soup'), file: 'pot-boil', vol: 0.5}, {t: E(10, 0.1), file: 'record-scratch', vol: 0.35},
	{t: A(13, 'delicious'), file: 'pop', vol: 0.45}, {t: A(13, 'wonderful'), file: 'pop', vol: 0.45}, {t: A(13, 'Keep'), file: 'footsteps', vol: 0.35},
	{t: A(14, 'empty'), file: 'sad-trombone', vol: 0.35}, {t: TAPE_ON, file: 'cupboard-close', vol: 0.5},
	{t: A(15, 'three'), file: 'closet-burst', vol: 0.35}, ...[0.1, 0.45, 0.8, 1.1].map((d) => ({t: E(15, d), file: 'pop', vol: 0.3})),
	{t: TAPE_OFF, file: 'record-scratch', vol: 0.5}, {t: A(19, 'lied'), file: 'whoosh-ding', vol: 0.45}, {t: A(20, 'exam'), file: 'sad-trombone', vol: 0.3},
	{t: A(21, 'red'), file: 'sparkle', vol: 0.4}, {t: A(23, 'tag'), file: 'pop', vol: 0.45},
	{t: E(24, 0.1), file: 'gate-creak', vol: 0.4}, {t: BURST, file: 'closet-burst', vol: 0.75},
	{t: TL.scenes.find((s) => s.place === 'night')!.start + 0.2, file: 'pop', vol: 0.25},
	{t: E(28, 0.3), file: 'record-scratch', vol: 0.35}, {t: A(31, 'wonderful'), file: 'holy-choir', vol: 0.3},
	{t: LID, file: 'cupboard-open', vol: 0.6}, {t: LID + 0.1, file: 'pot-boil', vol: 0.6}, {t: A(34) - 0.05, file: 'record-scratch', vol: 0.35},
	{t: A(35, 'honest'), file: 'pop', vol: 0.5}, {t: A(35, 'peaceful'), file: 'pop', vol: 0.5}, {t: TL.endCardStart, file: 'jingle', vol: 0.6},
	...PAYS.filter((_, i) => i < 4 || i > 12).map(([w]) => ({t: w + FLY - 0.05, file: 'ka-ching', vol: 0.45})),
	...advance.filter((_, i) => i % 3 === 0).map(([w]) => ({t: w + FLY, file: 'ka-ching', vol: 0.3})),
];
const Layer: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>;

export const Ep08: React.FC = () => {
	const t = useCurrentFrame() / FPS;
	const cast = castAt(TL, ST, t);
	const cam = camAt(TL, ST, t, (who: Who, tt: number) => castAt(TL, ST, tt)[who]?.x ?? 960);
	const place = currentScene(TL, t).place;
	const b = bg(place);
	const shakeT = [A(9, 'Three'), A(17), BURST, LID].map((s) => t - s).find((d) => d >= 0 && d < 0.45);
	const shake = shakeT === undefined ? 0 : Math.sin(shakeT * 90) * 13 * (1 - shakeT / 0.45);
	const [jx, jy, js] = JAR[place];
	const n = place === 'cold' ? 4000 : total(t);
	const nod = t > E(15, 0.05) && t < A(16) + 0.4 ? Math.abs(Math.sin((t - E(15)) * 9)) * 26 : 0;
	const lastPay = PAYS.map((p) => t - p[0] - FLY).find((d) => d >= 0 && d < 0.25);
	const coldPays: Pay[] = [0, 0.25, 0.5].map((d) => [A(1, 'let') + d, 0, 'Cee'] as Pay);
	const flying = (place === 'cold' ? coldPays : PAYS).filter(([w]) => t >= w && t < w + FLY);
	const cx = cast.Cee?.x ?? 0, px = cast.Jean?.x ?? 0;
	const sweaty = place === 'cold' || (t >= A(11) && t < E(13)) || (t >= A(15, 'mother') && t < A(17)) || (t >= LID && t < TL.endCardStart);
	const jeanSweat = place === 'wardrobe' && t >= A(21, 'red') && t < BURST;
	const actor = (who: Who) => cast[who] && <Actor key={who} who={who} s={cast[who]!} mouth={mouthAt(TL, who, t)} t={t} floor={960 + (who === 'Cee' ? nod : 0)} extra={who === 'Jean' ? {shoes: 'slippers'} : undefined} />;
	const doorOpen = t < BURST ? (t > E(24) ? Math.abs(Math.sin(t * 40)) * 0.08 : 0) : Math.min(1, (t - BURST) / 0.15);
	return (
		<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
			<AbsoluteFill style={{transform: `translate(${960 + shake}px, 540px) scale(${cam.z}) translate(${-cam.fx}px, ${-(cam.fy ?? 540)}px)`, transformOrigin: '0 0'}}>
				{b === 'home' && <Home />}
				{b === 'kitchen' && <Kitchen />}
				{b === 'wardrobe' && <DressingCorner open={doorOpen} />}
				{b === 'night' && <Dining t={t} />}
				{b !== 'night' && <Layer>{(b === 'home' || b === 'wardrobe') && <Stool x={jx} y={jy} />}<Jar x={jx} y={jy} s={js} n={n} bump={lastPay === undefined ? 0 : 1 - lastPay / 0.25} /></Layer>}
				{actor('Jean')}
				{actor('Cee')}
				{b === 'kitchen' && <Layer><Soup x={px} y={655} t={t} s={0.95} /></Layer>}
				{place === 'lunch' && <Layer><Tape t={t} x={cx} dy={nod} /></Layer>}
				{place === 'wardrobe' && <Layer>{t < BURST && <RedShoe x={cx + 146} y={440} t={t} />}<Avalanche t={t} /></Layer>}
				{b === 'night' && <><DiningTable /><Layer><Jar x={jx} y={jy} s={js} n={n} bump={lastPay === undefined ? 0 : 1 - lastPay / 0.25} /><Pot x={1085} y={764} t={t} /></Layer></>}
				<Layer>
					{sweaty && <Sweat t={t} x={cx} y={430 + nod} />}
					{jeanSweat && <Sweat t={t} x={px} y={500} />}
					{flying.map(([w, , who]) => {
						const p = (t - w) / FLY, x0 = who === 'Cee' ? cx - 30 : px + 30, ty = jy - 190 * js;
						return <Note key={w} x={x0 + (jx - x0) * p} y={600 + (ty - 600) * p - Math.sin(p * Math.PI) * 130} rot={p * 360} s={1.15} />;
					})}
				</Layer>
			</AbsoluteFill>
			<PlaceLabel tl={TL} t={t} names={PLACES} />
			<Cards t={t} />
			<Poll t={t} />
			<Captions tl={TL} t={t} gap={0.2} />
			<TitleCard t={t} />
			<EndCard t={t} />
			{TL.lines.map((l) => (
				<Sequence key={l.n} from={Math.round(l.start * FPS)} durationInFrames={Math.ceil((l.end - l.start) * FPS) + 3}>
					<Audio src={staticFile(`ep08/voice/${l.file}`)} trimBefore={Math.round(l.clip * FPS)} />
				</Sequence>
			))}
			{TL.scenes.map((s, i) => (
				<Sequence key={'amb' + i} from={Math.round(s.start * FPS)} durationInFrames={Math.max(1, Math.round((s.end - s.start) * FPS))}>
					<Audio src={staticFile(`sfx/${bg(s.place) === 'kitchen' ? 'kitchen-tone' : 'room-tone'}.mp3`)} volume={0.18} loop />
				</Sequence>
			))}
			{SFX.map((f, i) => (
				<Sequence key={'fx' + i} from={Math.max(0, Math.round(f.t * FPS))}>
					<Audio src={staticFile(`sfx/${f.file}.mp3`)} volume={f.vol ?? 0.6} />
				</Sequence>
			))}
		</AbsoluteFill>
	);
};
