// Episode 6: "Swap Day" — Cee says housework is easy, so Jean takes his laptop and he takes the house.
import React from 'react';
import {AbsoluteFill, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {loadHouseFonts} from '../../fonts/fonts';
import script from '../../../episodes/ep06-swap-day/script.json';
import timings from '../../../episodes/ep06-swap-day/timings.json';
import {Audio, FPS, Who, Staging, Timeline, buildTimeline, at, castAt, mouthAt, camAt, currentScene, Actor, Captions, PlaceLabel, popIn} from '../../engine/engine';
import {Home, Kitchen, Compound, Study} from '../../backgrounds/backgrounds';
import {K, Jean, Cee} from '../../characters/characters';

loadHouseFonts();

const PAUSE: Record<number, number> = {1: 0.1, 4: 0.4, 7: 0.5, 9: 0.35, 11: 0.4, 14: 0.4, 16: 0.5, 18: 0.3, 20: 0.5, 23: 0.35, 24: 0.3, 25: 0.5, 26: 0.4, 27: 0.5};
const ESTABLISH: Record<number, number> = {2: 0.5, 8: 0.9, 9: 0.8, 10: 0.5, 12: 0.3, 13: 0.2, 14: 0.2, 15: 0.9, 17: 0.4, 18: 0.3, 19: 0.3, 20: 0.2, 21: 1.1, 27: 1.2};
export const TL: Timeline = buildTimeline(script.map((l: any) => ({...l, pause: PAUSE[l.n], establish: ESTABLISH[l.n]})), timings as any, {title: 1.6, establish: 0.6, gap: 0.22, endHold: 0.5, endCard: 5, cold: 1, trim: true});
export const EP06_FRAMES = Math.ceil(TL.duration * FPS);
const A = (line: number, word?: string, occ?: number, edge?: 'start' | 'end', offset?: number) => at(TL, {line, word, occ, edge, offset});
const E = (line: number, offset = 0) => A(line, undefined, undefined, 'end', offset);
const PLACES: Record<string, string> = {morning: 'One morning', kitchen: "Cee's shift: the kitchen", desk: "Jean's shift: the laptop", yard: "Cee's shift: the laundry", evening: 'That evening', night: 'Later that night'};
const bg = (p: string) => (p === 'cold' || p === 'night' || p.startsWith('kitchen') ? 'kitchen' : p.startsWith('desk') ? 'desk' : p.startsWith('yard') ? 'yard' : 'home');

const ST: Staging = {
	speakerZoom: 1.14,
	sceneCast: {
		cold: {Cee: {x: 650, pose: 'cheer', expr: 'shocked', look: 1}},
		morning: {Jean: {x: 560, pose: 'crossed', expr: 'annoyed', look: 1}, Cee: {x: 1120, pose: 'phone', expr: 'neutral', look: 0}},
		kitchen: {Cee: {x: 650, pose: 'down', expr: 'happy', look: 1}}, kitchen2: {Cee: {x: 650, pose: 'down', expr: 'confused', look: 1}}, kitchen3: {Cee: {x: 650, pose: 'down', expr: 'sweet', look: 0}},
		desk: {Jean: {x: 1180, pose: 'down', expr: 'neutral', look: -1}}, desk2: {Jean: {x: 1180, pose: 'down', expr: 'neutral', look: -1}}, desk3: {Jean: {x: 1180, pose: 'down', expr: 'happy', look: -1}}, desk3b: {Jean: {x: 1180, pose: 'down', expr: 'confused', look: -1}},
		yard: {Cee: {x: 600, pose: 'down', expr: 'happy', look: 1}}, yard2: {Cee: {x: 600, pose: 'facepalm', expr: 'tired', look: 0}}, yard3: {Cee: {x: 600, pose: 'down', expr: 'shocked', look: 0}},
		evening: {Jean: {x: 600, pose: 'hip', expr: 'smug', look: 1}, Cee: {x: 1150, pose: 'down', expr: 'tired', look: -1}},
		night: {Cee: {x: 520, pose: 'down', expr: 'neutral', look: 1}, Jean: {x: -250, pose: 'down', expr: 'sweet', look: 1}},
	},
	beats: {
		1: [{cam: {z: 1.5, fx: 800, fy: 560}}, {at: 'rice', cam: {z: 1.25, fx: 880, fy: 560}, cast: {Cee: {pose: 'point', expr: 'shocked'}}}],
		2: [{cam: 'wide'}, {at: 'seven', cam: {z: 1.25, fx: 1000, fy: 540}, cast: {Jean: {pose: 'point'}}}, {at: 'warming', cam: {z: 1.35, fx: 1120, fy: 560}, cast: {Cee: {expr: 'sweet', look: -1}}}],
		3: [{cast: {Cee: {pose: 'plead', expr: 'annoyed', look: -1}}}, {at: 'stressful', cam: {z: 1.45, fx: 1120, fy: 520}, cast: {Cee: {pose: 'facepalm', expr: 'tired'}}}],
		4: [{cam: {z: 1.2, fx: 700, fy: 540}, cast: {Jean: {pose: 'up', expr: 'annoyed'}}}, {at: 'watch', cast: {Jean: {pose: 'point', expr: 'smug'}, Cee: {expr: 'shocked', look: -1}}, cam: 'wide'}],
		5: [{cam: {z: 1.3, fx: 1100, fy: 540}, cast: {Cee: {pose: 'shrug', expr: 'smug', look: -1}}}, {at: 'Finish', cast: {Cee: {pose: 'point', expr: 'happy'}, Jean: {expr: 'angry'}}}],
		6: [{cam: {z: 1.3, fx: 640, fy: 540}, cast: {Jean: {pose: 'down', expr: 'sweet'}}}, {at: 'swap', cam: 'wide', cast: {Jean: {pose: 'present', expr: 'smug'}, Cee: {expr: 'confused'}}}, {at: 'laptop', cast: {Jean: {pose: 'point', expr: 'happy'}}}],
		7: [{cam: {z: 1.25, fx: 1120, fy: 540}, cast: {Cee: {pose: 'cheer', expr: 'happy', look: 0}}}, {at: 'best', cam: {z: 1.5, fx: 1120, fy: 500}, cast: {Cee: {pose: 'hug', expr: 'smug'}, Jean: {expr: 'smug', pose: 'crossed'}}}],
		8: [{cam: 'wide', cast: {Cee: {pose: 'point', expr: 'happy'}}}, {at: 'Pour', cast: {Cee: {pose: 'cheer', expr: 'happy'}}, cam: {z: 1.3, fx: 860, fy: 560}}, {at: 'love', cast: {Cee: {pose: 'hug', expr: 'sweet', look: 0}}}],
		9: [{cam: 'wide'}, {at: 'Dear', cam: {z: 1.25, fx: 1050, fy: 520}, cast: {Jean: {expr: 'neutral'}}}, {at: 'which', cast: {Jean: {pose: 'stop', expr: 'confused', look: 0}}}],
		10: [{cam: {z: 1.3, fx: 840, fy: 560}, cast: {Cee: {pose: 'shrug', expr: 'confused'}}}, {at: 'climbing', cam: {z: 1.6, fx: 950, fy: 600}, cast: {Cee: {expr: 'shocked'}}}],
		11: [{cam: {z: 1.5, fx: 800, fy: 560}, cast: {Cee: {pose: 'cheer', expr: 'shocked', look: 0}}}, {at: 'rice', cam: {z: 1.25, fx: 880, fy: 560}, cast: {Cee: {pose: 'point', expr: 'shocked', look: 1}}}],
		12: [{cam: {z: 1.35, fx: 1150, fy: 520}, cast: {Jean: {pose: 'stop', expr: 'annoyed', look: 0}}}, {at: 'meeting', cast: {Jean: {pose: 'down', expr: 'sweet', look: -1}}}],
		13: [{cam: {z: 1.2, fx: 1050, fy: 540}, cast: {Jean: {expr: 'neutral'}}}, {at: 'photo', cast: {Jean: {pose: 'point', expr: 'confused'}}}, {at: 'camera', cam: {z: 1.45, fx: 1180, fy: 520}, cast: {Jean: {pose: 'crossed', expr: 'shocked', look: 0}}}],
		14: [{cam: {z: 1.75, fx: 650, fy: 520}, cast: {Cee: {pose: 'hug', expr: 'smug', look: 0}}}],
		15: [{cam: 'wide', cast: {Cee: {pose: 'point', expr: 'happy'}}}, {at: 'White', cam: {z: 1.25, fx: 760, fy: 560}, cast: {Cee: {pose: 'shrug', expr: 'smug'}}}, {at: 'Unity', cast: {Cee: {pose: 'cheer', expr: 'happy', look: 0}}}],
		16: [{cam: {z: 1.15, fx: 1080, fy: 520}, cast: {Cee: {pose: 'down', expr: 'confused', look: 1}}}, {at: 'pink', cam: {z: 1.6, fx: 650, fy: 520}, cast: {Cee: {pose: 'cheer', expr: 'shocked', look: 0}}}],
		17: [{cam: 'wide', cast: {Jean: {pose: 'present', expr: 'happy', look: 0}}}, {at: 'Cee', cam: {z: 1.3, fx: 1150, fy: 520}, cast: {Jean: {pose: 'hip', expr: 'smug'}}}, {at: 'eleven', cast: {Jean: {pose: 'up', expr: 'happy'}}}],
		18: [{cam: {z: 1.4, fx: 640, fy: 540}, cast: {Cee: {pose: 'facepalm', expr: 'tired'}}}, {at: 'grandfather', cast: {Cee: {pose: 'plead', expr: 'sad'}}}],
		19: [{cam: {z: 1.25, fx: 1050, fy: 540}, cast: {Jean: {expr: 'confused'}}}, {at: 'Farm', cam: {z: 1.4, fx: 1150, fy: 520}, cast: {Jean: {pose: 'point', expr: 'smug'}}}],
		20: [{cam: {z: 1.7, fx: 640, fy: 520}, cast: {Cee: {pose: 'cheer', expr: 'shocked'}}}, {at: 'important', cast: {Cee: {pose: 'plead', expr: 'sweet'}}, cam: {z: 1.35, fx: 700, fy: 540}}],
		21: [{cam: 'wide', cast: {Cee: {pose: 'plead', expr: 'tired'}}}, {at: 'break', cam: {z: 1.3, fx: 1100, fy: 540}}, {at: 'salary', cast: {Cee: {pose: 'facepalm', expr: 'sad'}, Jean: {expr: 'happy'}}}],
		22: [{cam: {z: 1.25, fx: 700, fy: 540}, cast: {Jean: {pose: 'chest', expr: 'happy'}}}, {at: 'one', cast: {Jean: {pose: 'point', expr: 'smug'}}}, {at: 'farm', cam: {z: 1.5, fx: 700, fy: 520}, cast: {Jean: {pose: 'hip', expr: 'smug'}, Cee: {expr: 'shocked'}}}],
		23: [{cam: {z: 1.75, fx: 1150, fy: 520}, cast: {Cee: {pose: 'shrug', expr: 'sweet'}}}],
		24: [{cam: {z: 1.2, fx: 760, fy: 540}, cast: {Jean: {pose: 'present', expr: 'sweet'}, Cee: {expr: 'confused'}}}, {at: 'one', cast: {Jean: {pose: 'phone', expr: 'smug'}}}, {at: 'forty', cam: {z: 1.5, fx: 700, fy: 520}, cast: {Jean: {pose: 'up', expr: 'happy'}, Cee: {expr: 'shocked'}}}],
		25: [{cam: {z: 1.6, fx: 1150, fy: 520}, cast: {Cee: {pose: 'cheer', expr: 'shocked'}}}, {at: 'harvested', cast: {Cee: {pose: 'plead', expr: 'sad'}}}, {at: 'cows', cam: {z: 1.9, fx: 1150, fy: 480}}],
		26: [{cam: {z: 1.25, fx: 760, fy: 540}, cast: {Jean: {pose: 'down', expr: 'sweet'}, Cee: {pose: 'down', expr: 'sad'}}}, {at: 'stressful', cast: {Jean: {pose: 'point', expr: 'smug'}}}, {at: 'rematch', cam: 'wide', cast: {Jean: {pose: 'hip', expr: 'smug'}, Cee: {expr: 'shocked'}}}],
		27: [{cam: {z: 1.35, fx: 760, fy: 560}, cast: {Cee: {pose: 'cheer', expr: 'shocked', look: 1}}}, {at: 'moving', cam: {z: 1.6, fx: 820, fy: 560}, cast: {Cee: {x: 380, pose: 'plead', expr: 'shocked'}}}],
		28: [{cam: 'wide', cast: {Jean: {x: 1450, pose: 'down', expr: 'sweet', look: -1}, Cee: {pose: 'plead', expr: 'tired', look: 1}}}, {at: 'Team', cast: {Jean: {pose: 'present', expr: 'happy', look: 0}}}],
	},
};

// ── the rice: how far it has climbed out of the pot (0 = still in, 1 = out of control) ──
const RICE_KEYS: [number, number][] = [[A(8, 'Rice'), 0.08], [A(10), 0.3], [A(10, 'climbing'), 0.55], [A(11), 0.75], [E(11), 0.95], [A(14), 1]];
const riceLevel = (t: number, place: string) => {
	if (place === 'cold' || place === 'night') return 1;
	let v = 0;
	for (let i = 0; i < RICE_KEYS.length; i++) {
		const [k, val] = RICE_KEYS[i];
		if (t >= k) {
			const nx = RICE_KEYS[i + 1];
			v = nx && t < nx[0] ? val + (nx[1] - val) * ((t - k) / (nx[0] - k)) : val;
		}
	}
	return v;
};
const Rice: React.FC<{t: number; place: string}> = ({t, place}) => {
	const L = riceLevel(t, place);
	const wob = place === 'night' && t >= A(27, 'moving') - 0.2 ? Math.sin(t * 30) * 8 : Math.sin(t * 6) * 3 * L;
	const h = 30 + L * 300;
	const cx = 1010, top = 560;
	const bumps = Array.from({length: 7}).map((_, i) => {
		const a = (i / 6) * Math.PI;
		return `Q${cx - Math.cos(a) * (95 + L * 50) - 20} ${top - h * Math.sin(a) - 30 + (i % 2 ? wob : -wob)} ${cx - Math.cos(a + Math.PI / 12) * (90 + L * 50)} ${top - h * Math.sin(a + Math.PI / 12)}`;
	}).join(' ');
	const flame = 1 + Math.sin(t * 25) * 0.15;
	return (
		<g>
			{/* burner + flame */}
			<rect x={890} y={618} width={240} height={16} rx={4} fill="#2C3247" stroke={K} strokeWidth={4} />
			<path d={`M950 620 Q960 ${620 - 26 * flame} 970 620 M1000 620 Q1010 ${620 - 32 * flame} 1020 620 M1050 620 Q1060 ${620 - 26 * flame} 1070 620`} fill="#F08A24" stroke="#E2574C" strokeWidth={4} />
			{/* the rice */}
			{L > 0.02 && <path d={`M${cx - 85} ${top} ${bumps} L${cx + 85} ${top} Z`} fill="#FFFDF4" stroke={K} strokeWidth={5} strokeLinejoin="round" />}
			{L > 0.4 && <path d={`M${cx - 90} ${top} Q${cx - 120} ${top + 30} ${cx - 110} ${top + 62 + L * 10} Q${cx - 96} ${top + 70} ${cx - 88} ${top + 30} Z M${cx + 90} ${top} Q${cx + 125} ${top + 26} ${cx + 116} ${top + 58} Q${cx + 100} ${top + 66} ${cx + 88} ${top + 26} Z`} fill="#FFFDF4" stroke={K} strokeWidth={4} />}
			{L > 0.2 && Array.from({length: Math.round(L * 14)}).map((_, i) => <ellipse key={i} cx={cx - 60 + ((i * 37) % 120)} cy={top - 20 - ((i * 53) % Math.max(20, h - 40))} rx={7} ry={3.5} fill="#EFE6CF" transform={`rotate(${i * 40} ${cx - 60 + ((i * 37) % 120)} ${top - 20 - ((i * 53) % Math.max(20, h - 40))})`} />)}
			{/* pot */}
			<path d={`M${cx - 90} ${top} L${cx + 90} ${top} L${cx + 80} 622 L${cx - 80} 622 Z`} fill="#9AA3B2" stroke={K} strokeWidth={5} strokeLinejoin="round" />
			<path d={`M${cx - 90} ${top + 14} L${cx - 118} ${top + 10} M${cx + 90} ${top + 14} L${cx + 118} ${top + 10}`} stroke={K} strokeWidth={10} strokeLinecap="round" />
			{/* the lid rides on top of the rice */}
			<g transform={`translate(${cx + L * 30},${top - h - 18 + wob}) rotate(${L * 18 + wob})`}>
				<ellipse cx={0} cy={0} rx={92} ry={16} fill="#B7BFCC" stroke={K} strokeWidth={5} />
				<rect x={-14} y={-22} width={28} height={14} rx={6} fill="#2C3247" stroke={K} strokeWidth={4} />
			</g>
			{/* smoke when it is out of control */}
			{L > 0.7 && [0, 1, 2].map((i) => { const p = (t * 0.7 + i / 3) % 1; return <circle key={i} cx={cx - 40 + i * 50 + p * 40} cy={top - h - 40 - p * 300} r={20 + p * 40} fill="#B7BCC6" stroke={K} strokeWidth={4} opacity={0.85 - p * 0.7} />; })}
		</g>
	);
};

// ── Jean's desk, drawn in front of her ──
const StudyDesk: React.FC<{t: number; place: string}> = ({t, place}) => {
	const glow = place === 'desk3b' && t >= A(19, 'Farm') ? '#9FE39A' : place === 'desk2' ? '#F7B6CE' : '#BEE3F5';
	return (
		<g>
			<rect x={560} y={690} width={980} height={34} rx={6} fill="#C99A55" stroke={K} strokeWidth={5} />
			<rect x={600} y={724} width={900} height={170} fill="#A97B55" stroke={K} strokeWidth={5} />
			<rect x={1240} y={744} width={230} height={130} rx={6} fill="#B98A5E" stroke={K} strokeWidth={4} />
			<rect x={1335} y={800} width={40} height={10} rx={5} fill="#F4D35E" stroke={K} strokeWidth={2} />
			{/* laptop facing the viewer */}
			<path d="M680 690 L1000 690 L1020 706 L660 706 Z" fill="#6C7A89" stroke={K} strokeWidth={4} strokeLinejoin="round" />
			<rect x={700} y={490} width={280} height={200} rx={10} fill="#2C3247" stroke={K} strokeWidth={5} />
			<rect x={716} y={506} width={248} height={168} fill={glow} />
			<circle cx={840} cy={498} r={4} fill="#9AA3B2" />
			{/* a mug */}
			<rect x={1060} y={630} width={60} height={60} rx={8} fill="#4C9A3C" stroke={K} strokeWidth={4} />
			<path d="M1120 644 Q1142 660 1120 676" stroke={K} strokeWidth={5} fill="none" />
		</g>
	);
};

// ── the yard: bucket and washing line ──
const Laundry: React.FC<{t: number; place: string}> = ({t, place}) => {
	const hung = place !== 'yard' || t >= A(16) - 0.1;
	const pinkP = Math.min(1, Math.max(0, (t - A(16)) / 0.4));
	const shirt = (x: number, c: string, i: number) => (
		<g key={x} transform={`translate(${x},450) rotate(${Math.sin(t * 2 + i) * 3})`}>
			<path d="M-60 0 L-20 -6 Q0 14 20 -6 L60 0 L84 44 L54 58 L48 34 L48 140 L-48 140 L-48 34 L-54 58 L-84 44 Z" fill={c} stroke={K} strokeWidth={5} strokeLinejoin="round" />
		</g>
	);
	const pink = place === 'yard' ? `rgb(${255 - pinkP * 13},${255 - pinkP * 132},${255 - pinkP * 89})` : '#F27BA6';
	return (
		<g>
			<path d="M1000 880 L1000 400 M1900 880 L1900 400" stroke={K} strokeWidth={14} />
			<path d="M1000 440 Q1450 470 1900 440" stroke={K} strokeWidth={4} fill="none" />
			{hung && [1120, 1300, 1480, 1660].map((x, i) => shirt(x, i === 2 ? '#E2574C' : pink, i))}
			{/* bucket with foam */}
			<path d="M760 800 L940 800 L920 940 L780 940 Z" fill="#3E6FB0" stroke={K} strokeWidth={5} strokeLinejoin="round" />
			<path d="M760 800 Q780 760 810 790 Q840 750 870 790 Q900 755 940 800 Z" fill="#fff" stroke={K} strokeWidth={4} />
			{!hung && <path d="M820 790 L840 740 L870 745 L860 790 Z" fill="#E2574C" stroke={K} strokeWidth={4} />}
			{[0, 1, 2].map((i) => { const p = (t * 0.5 + i / 3) % 1; return <circle key={i} cx={800 + i * 50} cy={760 - p * 220} r={12 + p * 10} fill="#fff" stroke="#9EC9F0" strokeWidth={4} opacity={1 - p} />; })}
		</g>
	);
};

const Pop: React.FC<{t: number; a: number; b: number; children: React.ReactNode; top?: number; left?: number; right?: number; rot?: number}> = ({t, a, b, children, top = 60, left, right, rot = -3}) => {
	if (t < a - 0.05 || t > b) return null;
	const s = popIn((t - a + 0.05) / 0.32) * (t > b - 0.2 ? Math.max(0, (b - t) / 0.2) : 1);
	const mid = left === undefined && right === undefined;
	return <div style={{position: 'absolute', top, left: mid ? 0 : left, right: mid ? 0 : right, display: 'flex', justifyContent: 'center'}}><div style={{transform: `scale(${s}) rotate(${rot}deg)`}}>{children}</div></div>;
};
const card: React.CSSProperties = {background: '#FFFDF4', border: `6px solid ${K}`, boxShadow: '0 10px 0 rgba(0,0,0,.28)', fontFamily: 'Fredoka', fontWeight: 600, color: K, borderRadius: 20};
const Tick: React.FC<{on: boolean; label: string; bad?: boolean}> = ({on, label, bad}) => <div style={{fontSize: 46, lineHeight: 1.3, color: on ? K : '#C9C3B8', whiteSpace: 'nowrap'}}>{on ? (bad ? '✗' : '✓') : '·'} {label}</div>;

// A small cow and barn: the "Farm Kingdom" game icon.
const FarmIcon: React.FC<{s?: number}> = ({s = 1}) => (
	<svg width={160 * s} height={160 * s} viewBox="0 0 160 160">
		<rect x={4} y={4} width={152} height={152} rx={34} fill="#6FCF7A" stroke={K} strokeWidth={6} />
		<path d="M30 92 L80 50 L130 92 L130 132 L30 132 Z" fill="#D8403A" stroke={K} strokeWidth={5} strokeLinejoin="round" />
		<rect x={66} y={98} width={28} height={34} fill="#fff" stroke={K} strokeWidth={4} />
		<path d="M66 98 L94 132 M94 98 L66 132" stroke={K} strokeWidth={3} />
		<ellipse cx={122} cy={44} rx={22} ry={16} fill="#fff" stroke={K} strokeWidth={4} /><circle cx={116} cy={42} r={5} fill={K} /><ellipse cx={136} cy={50} rx={8} ry={6} fill="#F7B6CE" stroke={K} strokeWidth={3} />
	</svg>
);
// Cee's face on a photo, for the meeting camera.
const CeeFace: React.FC<{size: number}> = ({size}) => (
	<div style={{width: size, height: size, overflow: 'hidden', position: 'relative', background: '#9EC9F0', border: `5px solid ${K}`, borderRadius: 10}}>
		<div style={{position: 'absolute', left: -size * 0.32, top: -size * 0.06}}><Cee height={size * 3.1} expr="happy" /></div>
	</div>
);

const Cards: React.FC<{t: number}> = ({t}) => (
	<>
		<Pop t={t} a={A(2, 'seven')} b={E(2, 0.2)} left={1320} top={70} rot={4}><div style={{...card, background: '#2C3247', color: '#F4D35E', fontSize: 64, padding: '10px 36px', textAlign: 'center'}}>ON THE SOFA<div style={{fontSize: 110, color: '#E2574C', fontWeight: 700}}>7:00</div></div></Pop>
		<Pop t={t} a={A(3, 'stressful')} b={E(3, 0.25)} left={110} top={90} rot={-4}><div style={{...card, padding: '16px 36px', fontSize: 50}}>STRESS LEVEL<div style={{display: 'flex', gap: 8, marginTop: 8}}>{[0, 1, 2, 3, 4].map((i) => <div key={i} style={{width: 60, height: 40, border: `4px solid ${K}`, borderRadius: 8, background: i < 5 ? '#E2574C' : '#fff'}} />)}</div><div style={{fontSize: 34, color: '#7A7A86'}}>(he says)</div></div></Pop>
		<Pop t={t} a={A(4, 'cook')} b={E(4, 0.3)} left={1330} top={30} rot={3}><div style={{...card, padding: '16px 34px'}}><div style={{fontSize: 40, color: '#9B85BD', fontWeight: 700}}>JEAN'S DAY</div><Tick on={t >= A(4, 'cook')} label="Cook" /><Tick on={t >= A(4, 'wash')} label="Wash" /><Tick on={t >= A(4, 'sweep')} label="Sweep" /><Tick on={t >= A(4, 'watch')} label="Watch Cee sleep" /></div></Pop>
		<Pop t={t} a={A(5, 'Rice')} b={E(5, 0.3)} left={90} top={90} rot={-3}><div style={{...card, padding: '14px 34px', fontSize: 58}}>{t >= A(5, 'Rice') ? 'Rice' : ''}{t >= A(5, 'water') ? ' + water' : ''}{t >= A(5, 'fire') ? ' + fire' : ''}{t >= A(5, 'Finish') ? <span style={{color: '#4C9A3C', fontWeight: 700}}> = EASY</span> : ''}</div></Pop>
		<Pop t={t} a={A(6, 'swap')} b={E(6, 0.4)} top={60} rot={-2}><div style={{...card, background: '#F4D35E', fontSize: 120, fontWeight: 700, padding: '4px 60px'}}>SWAP DAY ⇄</div></Pop>
		<Pop t={t} a={A(7, 'best')} b={E(7, 0.35)} left={1350} top={110} rot={6}><div style={{...card, background: '#F4D35E', borderRadius: 200, width: 320, height: 320, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontSize: 46, fontWeight: 700, textAlign: 'center', lineHeight: 1.1}}>BEST<br />HOUSEWIFE<div style={{fontSize: 30, marginTop: 8}}>(not yet)</div></div></Pop>
		<Pop t={t} a={A(8, 'one')} b={A(8, 'More', 1, 'start', -0.1)} left={1250} top={80} rot={3}><div style={{...card, fontSize: 60, padding: '10px 40px'}}>STEP 1: RICE</div></Pop>
		<Pop t={t} a={A(8, 'More')} b={E(8, 0.3)} left={1250} top={80} rot={3}><div style={{...card, fontSize: 52, padding: '10px 40px', textAlign: 'center'}}>Rice used:<div style={{fontSize: 80, color: '#E2574C', fontWeight: 700}}>ALL OF IT</div></div></Pop>
		<Pop t={t} a={A(9, 'Dear')} b={E(9, 0.3)} left={120} top={80} rot={-2}>
			<div style={{...card, padding: '18px 34px', width: 640, fontSize: 38, lineHeight: 1.35}}>
				<div style={{fontSize: 30, color: '#7A7A86'}}>From: The Office · Subject: Report?</div>
				<div style={{borderTop: `4px solid ${K}`, marginTop: 8, paddingTop: 8}}>Dear Cee, please send the report you promised in <span style={{background: t >= A(9, 'March', 1) ? '#F4D35E' : 'transparent', padding: '0 6px'}}>March</span>.</div>
				{t >= A(9, 'which') && <div style={{fontSize: 34, color: '#D8403A', marginTop: 6}}>Sent: a long, long time ago</div>}
			</div>
		</Pop>
		<Pop t={t} a={A(12, 'meeting')} b={A(13, 'photo', 1, 'start', -0.1)} left={110} top={80} rot={-2}><div style={{...card, fontSize: 56, padding: '10px 36px', display: 'flex', alignItems: 'center', gap: 16}}><span style={{width: 34, height: 34, borderRadius: 40, background: '#E2574C', border: `4px solid ${K}`, display: 'inline-block'}} />IN A MEETING</div></Pop>
		<Pop t={t} a={A(13, 'photo')} b={E(14, 0.3)} left={110} top={70} rot={-2}>
			<div style={{...card, padding: 18, background: '#2C3247'}}>
				<div style={{position: 'relative'}}>
					<CeeFace size={300} />
					<div style={{position: 'absolute', left: -20, top: 10, width: 110, height: 30, background: 'rgba(244,211,94,.85)', transform: 'rotate(-30deg)', border: `3px solid ${K}`}} />
					<div style={{position: 'absolute', right: -20, top: 10, width: 110, height: 30, background: 'rgba(244,211,94,.85)', transform: 'rotate(30deg)', border: `3px solid ${K}`}} />
				</div>
				<div style={{color: '#fff', fontSize: 38, marginTop: 10, textAlign: 'center'}}>Cee {t >= A(14) ? '(listening ✓)' : '(camera on)'}</div>
			</div>
		</Pop>
		<Pop t={t} a={A(15, 'White')} b={E(15, 0.3)} left={1150} top={90} rot={3}><div style={{...card, fontSize: 56, padding: '12px 36px'}}>WHITE {t >= A(15, 'red') ? <span style={{color: '#E2574C'}}>+ RED</span> : ''} {t >= A(15, 'Unity') ? '= UNITY' : ''}</div></Pop>
		<Pop t={t} a={A(17, 'Report')} b={E(17, 0.3)} left={110} top={70} rot={-3}><div style={{...card, padding: '16px 34px'}}><div style={{fontSize: 40, color: '#3F8A33', fontWeight: 700}}>CEE'S WEEK</div><Tick on={t >= A(17, 'Report')} label="Report sent" /><Tick on={t >= A(17, 'Emails')} label="Emails answered" /><Tick on={t >= A(17, 'whole')} label="Whole week: done" />{t >= A(17, 'eleven') && <div style={{fontSize: 70, fontWeight: 700, color: '#E2574C'}}>11:00 a.m.</div>}</div></Pop>
		<Pop t={t} a={A(18, 'grandfather')} b={E(18, 0.3)} left={1150} top={90} rot={3}><div style={{...card, fontSize: 46, padding: '12px 36px', textAlign: 'center'}}>Time spent washing:<div style={{fontSize: 74, fontWeight: 700, color: '#3E6FB0'}}>3 generations</div></div></Pop>
		<Pop t={t} a={A(19, 'icon')} b={E(19, 0.3)} left={150} top={70} rot={-3}><div style={{...card, padding: '16px 30px', display: 'flex', alignItems: 'center', gap: 24}}><FarmIcon s={1.3} /><div style={{fontSize: 52}}>{t >= A(19, 'Farm') ? 'Farm Kingdom' : '?'}{t >= A(19, 'Level') && <div style={{fontSize: 70, color: '#E2574C', fontWeight: 700}}>LEVEL 6</div>}</div></div></Pop>
		<Pop t={t} a={A(20, 'important')} b={E(20, 0.4)} left={1150} top={90} rot={4}><div style={{...card, padding: '14px 30px', display: 'flex', alignItems: 'center', gap: 20}}><FarmIcon s={0.8} /><div style={{fontSize: 44}}>very_important<br />work_file</div></div></Pop>
		<Pop t={t} a={A(21, 'break')} b={E(21, 0.3)} left={1230} top={60} rot={3}><div style={{...card, padding: '16px 34px'}}><div style={{fontSize: 40, color: '#9B85BD', fontWeight: 700}}>JEAN'S JOB</div><Tick bad on={t >= A(21, 'break')} label="Break" /><Tick bad on={t >= A(21, 'lunch')} label="Lunch" /><Tick bad on={t >= A(21, 'salary')} label="Salary" /></div></Pop>
		<Pop t={t} a={A(22, 'one')} b={E(22, 0.3)} left={1210} top={60} rot={3}><div style={{...card, padding: '16px 34px'}}><div style={{fontSize: 40, color: '#3F8A33', fontWeight: 700}}>CEE'S JOB</div><Tick on={t >= A(22, 'one')} label="1 meeting" /><Tick on={t >= A(22, 'two')} label="2 emails" />{t >= A(22, 'farm') && <div style={{display: 'flex', alignItems: 'center', gap: 12, fontSize: 46}}><FarmIcon s={0.45} /> 1 farm</div>}</div></Pop>
		<Pop t={t} a={A(24, 'Six')} b={E(25, 0.2)} left={1240} top={24} rot={2}>
			<div style={{...card, padding: '16px 30px', width: 560}}>
				<div style={{display: 'flex', alignItems: 'center', gap: 16}}><FarmIcon s={0.6} /><div style={{fontSize: 46}}>Farm Kingdom</div></div>
				<div style={{fontSize: 40, marginTop: 8}}>{t >= A(24, 'one') ? 'Jean, 1 hour:' : 'Cee, 6 months:'}</div>
				<div style={{height: 46, border: `5px solid ${K}`, borderRadius: 14, background: '#fff', overflow: 'hidden'}}><div style={{height: '100%', width: t >= A(24, 'forty') ? '100%' : '15%', background: t >= A(24, 'one') ? '#9B85BD' : '#4C9A3C'}} /></div>
				<div style={{fontSize: 70, fontWeight: 700, color: '#E2574C'}}>LEVEL {t >= A(24, 'forty') ? '40' : '6'}</div>
			</div>
		</Pop>
		<Pop t={t} a={A(26, 'rematch')} b={E(26, 0.5)} top={50} rot={-2}>
			<div style={{...card, background: '#D8403A', color: '#fff', padding: '10px 50px 16px', textAlign: 'center'}}>
				<div style={{fontSize: 46, color: '#F4D35E'}}>TOMORROW · THE REMATCH</div>
				<div style={{fontSize: 100, fontWeight: 700}}>CEE vs RICE</div>
			</div>
		</Pop>
	</>
);

const Poll: React.FC<{t: number}> = ({t}) => {
	const btn = (label: string, c: string, a: number) => <div style={{...card, background: c, color: '#fff', fontSize: 84, fontWeight: 700, padding: '18px 50px', transform: `scale(${popIn((t - a) / 0.35)})`}}>{label}</div>;
	if (t < A(28, 'Team') - 0.05 || t >= TL.endCardStart) return null;
	return <div style={{position: 'absolute', left: 0, right: 0, top: 60, display: 'flex', gap: 60, justifyContent: 'center'}}>{btn('TEAM JEAN', '#9B85BD', A(28, 'Team'))}{btn('TEAM CEE', '#3F8A33', A(28, 'Team', 2))}</div>;
};

const TitleCard: React.FC<{t: number}> = ({t}) => {
	const p = t - TL.titleStart;
	if (p < 0 || t >= TL.titleEnd) return null;
	const out = t > TL.titleEnd - 0.25 ? (t - (TL.titleEnd - 0.25)) / 0.25 : 0;
	return (
		<AbsoluteFill style={{background: '#3E6FB0', justifyContent: 'center', alignItems: 'center', opacity: 1 - out, gap: 24, textAlign: 'center'}}>
			<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 44, color: '#DCEBFA', transform: `scale(${popIn((p + 0.15) / 0.3)})`}}>Family Style Funnies</div>
			<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 150, color: '#fff', transform: `scale(${popIn((p + 0.05) / 0.35)})`}}>Swap Day</div>
			<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 52, color: '#F4D35E', transform: `scale(${popIn((p - 0.15) / 0.35)})`}}>his job · her job · one pot of rice</div>
		</AbsoluteFill>
	);
};
const EndCard: React.FC<{t: number}> = ({t}) => {
	if (t < TL.endCardStart) return null;
	const p = t - TL.endCardStart;
	return (
		<AbsoluteFill style={{background: '#2C3247', justifyContent: 'center', alignItems: 'center', gap: 26, opacity: Math.min(1, p / 0.3)}}>
			<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 110, color: '#fff', transform: `scale(${popIn(p / 0.4)})`}}>Family Style Funnies</div>
			<div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 50, color: '#F4D35E', transform: `scale(${popIn((p - 0.4) / 0.4)})`}}>Subscribe for more family trouble!</div>
			<div style={{position: 'absolute', left: 140, bottom: 0}}><Jean height={460} pose="hip" expr="smug" look={1} shoes="slippers" /></div>
			<div style={{position: 'absolute', right: 140, bottom: 0}}><Cee height={500} pose="facepalm" expr="tired" look={-1} /></div>
		</AbsoluteFill>
	);
};

type Fx = {t: number; file: string; vol?: number};
const SFX: Fx[] = [
	{t: 0.05, file: 'pot-boil', vol: 0.55},
	{t: A(1, 'rice'), file: 'record-scratch', vol: 0.4},
	{t: TL.titleStart, file: 'whoosh-ding', vol: 0.6},
	{t: A(2, 'seven'), file: 'pop', vol: 0.5},
	{t: A(3, 'stressful'), file: 'sad-trombone', vol: 0.3},
	...['cook', 'wash', 'sweep', 'watch'].map((w) => ({t: A(4, w), file: 'pop', vol: 0.45})),
	...['Rice', 'water', 'fire'].map((w) => ({t: A(5, w), file: 'pop', vol: 0.45})),
	{t: A(5, 'Finish'), file: 'ka-ching', vol: 0.5},
	{t: A(6, 'swap'), file: 'whoosh-ding', vol: 0.6},
	{t: A(7, 'best'), file: 'sparkle', vol: 0.5},
	{t: A(8, 'Pour'), file: 'tea-pour', vol: 0.5},
	{t: A(9, 'Dear') - 0.3, file: 'bank-alert', vol: 0.4},
	{t: A(9, 'which'), file: 'record-scratch', vol: 0.4},
	{t: A(10), file: 'pot-boil', vol: 0.5},
	{t: A(11), file: 'pot-boil', vol: 0.6},
	{t: A(12, 'meeting'), file: 'pop', vol: 0.45},
	{t: A(13, 'photo'), file: 'record-scratch', vol: 0.45},
	{t: A(14, 'listening'), file: 'sparkle', vol: 0.4},
	{t: TL.scenes.find((s) => s.place === 'yard')!.start + 0.1, file: 'gate-creak', vol: 0.4},
	{t: A(15, 'White'), file: 'pop', vol: 0.45}, {t: A(15, 'red'), file: 'pop', vol: 0.45}, {t: A(15, 'Unity'), file: 'holy-choir', vol: 0.35},
	{t: A(16, 'pink'), file: 'record-scratch', vol: 0.5},
	{t: E(16), file: 'sad-trombone', vol: 0.4},
	...['Report', 'Emails', 'whole'].map((w) => ({t: A(17, w), file: 'pop', vol: 0.45})),
	{t: A(17, 'eleven'), file: 'ka-ching', vol: 0.5},
	{t: A(19, 'Farm'), file: 'sparkle', vol: 0.5},
	{t: A(20, 'touch'), file: 'record-scratch', vol: 0.5},
	...['break', 'lunch', 'salary'].map((w) => ({t: A(21, w), file: 'pop', vol: 0.45})),
	...['one', 'two'].map((w) => ({t: A(22, w), file: 'pop', vol: 0.45})),
	{t: A(22, 'farm'), file: 'record-scratch', vol: 0.45},
	{t: A(24, 'forty'), file: 'ka-ching', vol: 0.55},
	{t: E(25), file: 'sad-trombone', vol: 0.45},
	{t: A(26, 'rematch'), file: 'whoosh-ding', vol: 0.55},
	{t: A(27) - 0.6, file: 'pot-boil', vol: 0.6},
	{t: A(28, 'Team'), file: 'pop', vol: 0.6}, {t: A(28, 'Team', 2), file: 'pop', vol: 0.6},
	{t: TL.endCardStart, file: 'jingle', vol: 0.7},
];

const Layer: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>;

export const Ep06: React.FC = () => {
	const t = useCurrentFrame() / FPS;
	const cast = castAt(TL, ST, t);
	const cam = camAt(TL, ST, t, (who: Who, tt: number) => castAt(TL, ST, tt)[who]?.x ?? 960);
	const place = currentScene(TL, t).place;
	const b = bg(place);
	const shakeT = [A(1), A(11), A(16, 'pink'), A(27)].map((s) => t - s).find((d) => d >= 0 && d < 0.4);
	const shake = shakeT === undefined ? 0 : Math.sin(shakeT * 90) * 12 * (1 - shakeT / 0.4);
	const order: Who[] = ['Jean', 'Cee'];
	return (
		<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
			<AbsoluteFill style={{transform: `translate(${960 + shake}px, 540px) scale(${cam.z}) translate(${-cam.fx}px, ${-(cam.fy ?? 540)}px)`, transformOrigin: '0 0'}}>
				{b === 'home' && <Home />}
				{b === 'kitchen' && <Kitchen doors={[0, 1, 0, 0, 1, 0]} />}
				{b === 'desk' && <Study />}
				{b === 'yard' && <Compound />}
				{b === 'kitchen' && <Layer><Rice t={t} place={place} /></Layer>}
				{b === 'yard' && <Layer><Laundry t={t} place={place} /></Layer>}
				{order.map((who) => cast[who] && <Actor key={who} who={who} s={cast[who]!} mouth={mouthAt(TL, who, t)} t={t} extra={who === 'Jean' ? {shoes: 'slippers'} : undefined} />)}
				{b === 'desk' && <Layer><StudyDesk t={t} place={place} /></Layer>}
				{place === 'evening' && <div style={{position: 'absolute', left: -200, top: -200, width: 2400, height: 1500, background: 'rgba(240,138,36,0.16)'}} />}
				{place === 'night' && <div style={{position: 'absolute', left: -200, top: -200, width: 2400, height: 1500, background: 'rgba(20,24,48,0.55)'}} />}
				{place === 'night' && <Layer><circle cx={1010} cy={380} r={260} fill="#FFFDF4" opacity={0.08} /></Layer>}
			</AbsoluteFill>
			<PlaceLabel tl={TL} t={t} names={PLACES} />
			<Cards t={t} />
			<Poll t={t} />
			<Captions tl={TL} t={t} gap={0.2} />
			<TitleCard t={t} />
			<EndCard t={t} />
			{TL.lines.map((l) => (
				<Sequence key={l.n} from={Math.round(l.start * FPS)} durationInFrames={Math.ceil((l.end - l.start) * FPS) + 3}>
					<Audio src={staticFile(`ep06/voice/${l.file}`)} trimBefore={Math.round(l.clip * FPS)} />
				</Sequence>
			))}
			{TL.scenes.map((s, i) => {
				const k = bg(s.place);
				return (
					<Sequence key={'amb' + i} from={Math.round(s.start * FPS)} durationInFrames={Math.max(1, Math.round((s.end - s.start) * FPS))}>
						<Audio src={staticFile(`sfx/${k === 'kitchen' ? 'kitchen-tone' : k === 'yard' ? 'traffic' : 'room-tone'}.mp3`)} volume={k === 'yard' ? 0.12 : 0.18} loop />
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
