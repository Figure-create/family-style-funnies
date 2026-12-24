// Episode 5: "Daddy Has Sold You" — Ada overhears half a phone call and tells Tobi he is being sold.
import React from 'react';
import {AbsoluteFill, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {loadHouseFonts} from '../../fonts/fonts';
import script from '../../../episodes/ep05-dad-is-selling-you/script.json';
import timings from '../../../episodes/ep05-dad-is-selling-you/timings.json';
import {Audio, FPS, Who, Staging, Timeline, buildTimeline, at, castAt, mouthAt, camAt, currentScene, Actor, Captions, PlaceLabel, popIn} from '../../engine/engine';
import {Home, Passage, Bedroom, Kitchen, Compound} from '../../backgrounds/backgrounds';
import {Generator, Tarp, Wheelbarrow, Meat} from '../../props/props';
import {K, Tobi, Ada} from '../../characters/characters';

loadHouseFonts();

const PAUSE: Record<number, number> = {1: 0.1, 4: 0.5, 8: 0.45, 9: 0.35, 11: 0.5, 15: 0.35, 16: 0.7, 19: 0.4, 20: 0.35, 21: 0.4, 22: 0.7, 25: 0.8, 26: 0.5, 27: 0.6, 28: 0.4, 29: 0.4};
const ESTABLISH: Record<number, number> = {2: 0.5, 5: 0.6, 12: 1.3, 17: 1.0, 26: 1.5};
const KEEP = [6, 15, 23]; // laughs before the first word
export const TL: Timeline = buildTimeline(script.map((l: any) => ({...l, pause: PAUSE[l.n], establish: ESTABLISH[l.n], keepHead: KEEP.includes(l.n)})), timings as any, {title: 1.6, establish: 1, gap: 0.22, endHold: 0.5, endCard: 5, cold: 1, trim: true});
export const EP05_FRAMES = Math.ceil(TL.duration * FPS);
const A = (line: number, word?: string, occ?: number, edge?: 'start' | 'end', offset?: number) => at(TL, {line, word, occ, edge, offset});
const E = (line: number, offset = 0) => A(line, undefined, undefined, 'end', offset);
const PLACES: Record<string, string> = {passage: 'Outside the parlour, at night', bedroom: 'Two minutes later', kitchen: '5 a.m. the next day', compound: 'That afternoon', night: 'That night'};

const ST: Staging = {
	speakerZoom: 1.14,
	sceneCast: {
		cold: {Gateman: {x: 1540, pose: 'down', expr: 'happy', look: -1}, Tobi: {x: 1190, pose: 'cheer', expr: 'shocked', look: 1}},
		passage: {Ada: {x: 780, pose: 'chest', expr: 'neutral', look: 1}, Cee: {x: 1360, pose: 'phone', expr: 'neutral', look: 1}},
		bedroom: {Tobi: {x: 860, pose: 'down', expr: 'neutral', look: 1}, Ada: {x: 1230, pose: 'down', expr: 'neutral', look: -1}},
		kitchen: {Ada: {x: -200, pose: 'chest', expr: 'smug', look: 1}, Tobi: {x: 560, pose: 'cheer', expr: 'happy', look: 1}, Jean: {x: 960, pose: 'down', expr: 'confused', look: -1}, Cee: {x: 2100, pose: 'down', expr: 'confused', look: -1}},
		compound: {Ada: {x: 130, pose: 'down', expr: 'smug', look: 1}, Jean: {x: 370, pose: 'down', expr: 'neutral', look: 1}, Cee: {x: 660, pose: 'down', expr: 'happy', look: 1}, Tobi: {x: 1190, pose: 'down', expr: 'shocked', look: 1}, Gateman: {x: 1540, pose: 'down', expr: 'happy', look: -1}},
		night: {Jean: {x: 420, pose: 'down', expr: 'neutral', look: 1}, Cee: {x: 760, pose: 'down', expr: 'neutral', look: -1}, Tobi: {x: 1120, pose: 'down', expr: 'neutral', look: -1}, Ada: {x: 1500, pose: 'down', expr: 'neutral', look: -1}},
	},
	beats: {
		1: [{cam: {z: 1.55, fx: 1230, fy: 620}, cast: {Tobi: {pose: 'cheer', expr: 'shocked'}}}, {at: 'whole', cam: {z: 1.9, fx: 1190, fy: 590}, cast: {Tobi: {pose: 'chest', expr: 'angry'}}}],
		2: [{cam: 'wide'}, {at: 'Fifteen', cam: {z: 1.2, fx: 1300, fy: 560}}, {at: 'Drinks', cast: {Cee: {expr: 'annoyed'}, Ada: {expr: 'shocked'}}}, {at: 'Makes', cam: {z: 1.35, fx: 1040, fy: 600}, cast: {Cee: {expr: 'tired'}, Ada: {expr: 'shocked'}}}],
		3: [{cam: {z: 1.6, fx: 790, fy: 660}, cast: {Ada: {pose: 'chest', expr: 'confused'}}}, {at: 'That', cam: {z: 1.9, fx: 780, fy: 650}, cast: {Ada: {pose: 'cheer', expr: 'shocked'}}}],
		4: [{cast: {Cee: {expr: 'tired', look: -1}, Ada: {expr: 'shocked'}}}, {at: 'Just', cam: {z: 1.25, fx: 1100, fy: 570}, cast: {Cee: {expr: 'happy'}, Ada: {pose: 'plead', expr: 'shocked'}}}, {at: 'carry', cast: {Ada: {x: 240, pose: 'cheer', expr: 'shocked', look: -1}}}],
		5: [{cam: 'wide', cast: {Ada: {pose: 'point', expr: 'shocked'}, Tobi: {pose: 'phone', expr: 'neutral', look: 0}}}, {at: 'Daddy', cam: {z: 1.45, fx: 1200, fy: 640}, cast: {Ada: {pose: 'shrug', expr: 'sad'}, Tobi: {pose: 'phone', expr: 'confused'}}}],
		6: [{cast: {Tobi: {pose: 'shrug', expr: 'happy'}, Ada: {pose: 'crossed', expr: 'annoyed'}}}, {at: 'go', cast: {Tobi: {pose: 'point', expr: 'smug'}}}],
		7: [{cam: {z: 1.2, fx: 1090, fy: 520}, cast: {Ada: {pose: 'point', expr: 'neutral'}, Tobi: {expr: 'smug'}}}, {at: 'Drinks', cast: {Tobi: {expr: 'confused'}}}, {at: 'Refuses', cast: {Tobi: {expr: 'shocked'}, Ada: {pose: 'crossed'}}}],
		8: [{cam: {z: 1.75, fx: 860, fy: 620}, cast: {Tobi: {pose: 'chest', expr: 'shocked', look: 0}}}],
		9: [{cast: {Ada: {pose: 'chest', expr: 'sad'}, Tobi: {pose: 'chest', expr: 'shocked'}}}, {at: 'pain', cam: {z: 1.55, fx: 1200, fy: 650}, cast: {Ada: {pose: 'shrug', expr: 'sad'}}}],
		10: [{cam: {z: 1.35, fx: 940, fy: 600}, cast: {Tobi: {x: 960, pose: 'plead', expr: 'sad'}}}, {at: 'What', cast: {Tobi: {pose: 'cheer', expr: 'shocked'}}}],
		11: [{cam: {z: 1.35, fx: 1160, fy: 610}, cast: {Ada: {pose: 'hip', expr: 'smug'}, Tobi: {pose: 'plead', expr: 'sad'}}}, {at: 'And', cast: {Ada: {pose: 'crossed', expr: 'smug'}, Tobi: {expr: 'confused'}}}, {at: 'payment', cam: {z: 1.7, fx: 1230, fy: 640}, cast: {Ada: {pose: 'point', expr: 'happy'}}}],
		12: [{cam: 'wide', cast: {Jean: {pose: 'chest', expr: 'tired'}}}, {at: 'five', cast: {Jean: {pose: 'point', expr: 'confused'}}}, {at: 'mopping', cam: {z: 1.25, fx: 700, fy: 440}, cast: {Jean: {pose: 'present', expr: 'shocked'}}}],
		13: [{cam: {z: 1.4, fx: 600, fy: 560}, cast: {Tobi: {expr: 'sweet'}}}, {at: 'hardly', cast: {Tobi: {expr: 'happy'}, Jean: {pose: 'crossed', expr: 'confused'}}, cam: {z: 1.2, fx: 760, fy: 540}}],
		14: [{cam: 'wide', cast: {Cee: {x: 1300, pose: 'down', expr: 'confused'}, Jean: {pose: 'crossed', expr: 'annoyed'}}}, {at: 'Just', cam: {z: 1.3, fx: 1300, fy: 540}, cast: {Cee: {pose: 'plead', expr: 'tired'}}}],
		15: [{cam: {z: 1.5, fx: 580, fy: 600}, cast: {Tobi: {expr: 'shocked'}, Jean: {expr: 'confused'}}}, {at: 'cheap', cast: {Tobi: {expr: 'sweet'}, Cee: {pose: 'shrug', expr: 'confused'}}, cam: 'wide'}],
		16: [{cam: {z: 1.45, fx: 380, fy: 650}, cast: {Ada: {x: 300, pose: 'point', expr: 'smug'}, Tobi: {expr: 'tired', look: -1}}}, {at: 'Information', cam: {z: 1.8, fx: 300, fy: 690}, cast: {Ada: {pose: 'hip', expr: 'smug'}}}],
		17: [{cam: 'wide', cast: {Gateman: {pose: 'salute', expr: 'happy'}, Tobi: {expr: 'neutral'}}}, {at: 'carry', cast: {Gateman: {pose: 'down'}, Tobi: {pose: 'chest', expr: 'shocked'}}}, {at: 'wheelbarrow', cam: {z: 1.4, fx: 1560, fy: 660}}],
		18: [{cam: {z: 1.45, fx: 1290, fy: 600}, cast: {Tobi: {pose: 'point', expr: 'shocked'}}}, {at: 'buyer', cast: {Tobi: {pose: 'cheer', expr: 'shocked'}}}],
		19: [{cam: {z: 1.25, fx: 1450, fy: 560}, cast: {Gateman: {pose: 'down', expr: 'happy'}, Tobi: {pose: 'chest', expr: 'shocked'}}}, {at: 'keep', cam: 'wide', cast: {Gateman: {pose: 'point'}, Tobi: {pose: 'chest', expr: 'sad'}, Cee: {expr: 'happy'}}}],
		20: [{cam: {z: 1.55, fx: 1230, fy: 620}, cast: {Tobi: {pose: 'cheer', expr: 'shocked'}, Cee: {expr: 'confused'}, Jean: {expr: 'confused'}}}, {at: 'whole', cam: {z: 1.9, fx: 1190, fy: 590}, cast: {Tobi: {pose: 'chest', expr: 'angry'}, Cee: {expr: 'confused'}}}],
		21: [{cam: {z: 1.35, fx: 780, fy: 580}, cast: {Tobi: {x: 870, pose: 'plead', expr: 'sad', look: -1}, Cee: {pose: 'shrug', expr: 'confused'}, Jean: {expr: 'confused'}}}, {at: 'start', cast: {Tobi: {pose: 'cheer', expr: 'sad'}}}],
		22: [{cam: {z: 1.3, fx: 720, fy: 560}, cast: {Cee: {pose: 'shrug', expr: 'confused'}, Tobi: {expr: 'sad', look: -1}, Jean: {expr: 'confused'}}}, {at: 'Big', cam: {z: 1.45, fx: 960, fy: 700}, cast: {Cee: {pose: 'point', expr: 'happy'}, Tobi: {x: 1290, expr: 'shocked', look: -1}}}, {at: 'generator', cam: {z: 1.7, fx: 1010, fy: 760}}],
		23: [{cam: {z: 1.35, fx: 430, fy: 540}, cast: {Jean: {pose: 'up', expr: 'happy'}, Tobi: {expr: 'shocked'}, Cee: {expr: 'happy'}}}, {at: 'My', cast: {Jean: {pose: 'chest', expr: 'sweet'}}}, {at: 'who', cam: 'wide', cast: {Jean: {pose: 'present', expr: 'happy'}, Tobi: {pose: 'shrug', expr: 'sad'}, Cee: {expr: 'happy'}}}],
		24: [{cam: {z: 1.45, fx: 1290, fy: 600}, cast: {Tobi: {pose: 'cheer', expr: 'angry', look: -1}, Ada: {expr: 'shocked'}}}],
		25: [{cam: {z: 2, fx: 480, fy: 780}, cast: {Ada: {x: 170, pose: 'chest', expr: 'smug'}}}],
		26: [{cam: 'wide', cast: {Jean: {pose: 'crossed', expr: 'neutral'}, Cee: {expr: 'neutral'}}}, {at: 'Put', cam: {z: 1.25, fx: 600, fy: 560}, cast: {Jean: {pose: 'point', expr: 'neutral'}, Cee: {expr: 'happy'}}}],
		27: [{cam: {z: 1.35, fx: 800, fy: 520}, cast: {Cee: {pose: 'down', expr: 'shocked', look: 0}, Jean: {expr: 'confused'}}}, {at: 'The', cast: {Cee: {pose: 'plead', expr: 'sad'}, Jean: {pose: 'crossed', expr: 'annoyed'}}}],
		28: [{cam: {z: 1.35, fx: 1060, fy: 580}, cast: {Tobi: {pose: 'point', expr: 'smug'}, Cee: {pose: 'plead', expr: 'tired'}, Jean: {pose: 'crossed', expr: 'annoyed'}}}, {at: 'wrong', cast: {Tobi: {pose: 'crossed', expr: 'happy'}}}],
		29: [{cam: {z: 1.5, fx: 1500, fy: 640}, cast: {Ada: {x: 1600, pose: 'phone', expr: 'neutral', look: 1}, Tobi: {pose: 'crossed', expr: 'happy'}}}, {at: 'exchange', cam: {z: 1.1, fx: 1050, fy: 530}, cast: {Ada: {expr: 'smug'}, Tobi: {pose: 'down', expr: 'confused', look: 1}}}, {at: 'Drinks', cam: 'wide', cast: {Tobi: {pose: 'cheer', expr: 'angry'}, Cee: {pose: 'cheer', expr: 'happy'}, Jean: {pose: 'chest', expr: 'smug'}}}],
		30: [{cam: {z: 1.15, fx: 1100, fy: 580}, cast: {Ada: {pose: 'point', expr: 'happy', look: 0}, Tobi: {pose: 'crossed', expr: 'annoyed'}}}, {at: 'swap', cast: {Ada: {pose: 'shrug', expr: 'smug'}}}],
	},
};

const REVEAL = A(22, 'Big');
const NIGHT = TL.scenes.find((s) => s.place === 'night')!.start;
const DARK = NIGHT + 0.75;

// screen-space pop-up card
const Pop: React.FC<{t: number; a: number; b: number; children: React.ReactNode; top?: number; left?: number; right?: number; rot?: number}> = ({t, a, b, children, top = 60, left, right, rot = -3}) => {
	if (t < a - 0.05 || t > b) return null;
	const s = popIn((t - a + 0.05) / 0.32) * (t > b - 0.2 ? Math.max(0, (b - t) / 0.2) : 1);
	const mid = left === undefined && right === undefined;
	return <div style={{position: 'absolute', top, left: mid ? 0 : left, right: mid ? 0 : right, display: 'flex', justifyContent: 'center'}}><div style={{transform: `scale(${s}) rotate(${rot}deg)`}}>{children}</div></div>;
};
const card: React.CSSProperties = {background: '#FFFDF4', border: `6px solid ${K}`, boxShadow: '0 10px 0 rgba(0,0,0,.28)', fontFamily: 'Fredoka', fontWeight: 600, color: K, borderRadius: 20};

// The clues Ada collects, ticked off as they are said. In scene 2 they point at Tobi.
const Clues: React.FC<{t: number}> = ({t}) => {
	const rows: [string, number, number][] = [['15 years old', A(2, 'Fifteen'), A(7, 'Fifteen')], ['Drinks too much', A(2, 'Drinks'), A(7, 'Drinks')], ['Noisy all night', A(2, 'Makes'), A(2)], ['Refuses to start', A(4, 'refuses'), A(7, 'Refuses')]];
	const again = t >= A(7) - 0.3;
	const who = again || t >= A(3, 'Tobi');
	return (
		<Pop t={t} a={again ? A(7) : A(2, 'Fifteen')} b={again ? E(8, 0.1) : A(4, 'carry', undefined, 'start', 0.6)} left={again ? undefined : 60} right={again ? 60 : undefined} top={150} rot={again ? 2 : -2}>
			<div style={{...card, padding: '16px 28px 20px', display: 'flex', gap: 24, alignItems: 'center'}}>
				<div>
					<div style={{fontSize: 34, color: '#D45A88', fontWeight: 700}}>WHO IS IT?</div>
					{rows.map(([label, a, b]) => {
						const on = t >= (again ? b : a);
						return <div key={label} style={{fontSize: 42, lineHeight: 1.3, color: on ? K : '#C9C3B8', whiteSpace: 'nowrap'}}>{on ? '✓' : '·'} {on ? label : '. . . . . .'}</div>;
					})}
				</div>
				<div style={{width: 170, height: 200, borderRadius: 16, border: `5px solid ${K}`, background: '#F4D35E', overflow: 'hidden', position: 'relative'}}>
					{who ? <div style={{position: 'absolute', left: -52, top: -8, transform: `scale(${popIn((t - (again ? 0 : A(3, 'Tobi'))) / 0.3)})`}}><Tobi height={560} expr="tired" /></div> : <div style={{fontSize: 140, textAlign: 'center', lineHeight: 1.35, fontWeight: 700}}>?</div>}
				</div>
			</div>
		</Pop>
	);
};

// Running gag: how much meat Ada has earned.
const MeatCounter: React.FC<{t: number}> = ({t}) => {
	const steps: [number, number][] = [[A(11, 'meat'), 0], [A(12), 1], [A(16, 'Two'), 3], [A(17), 4], [A(25), 5]];
	if (t < steps[0][0] || t > E(25, 0.3)) return null;
	const [a, n] = steps.filter(([s]) => t >= s).pop()!;
	const bump = 1 + 0.18 * Math.max(0, 1 - (t - a) / 0.4);
	return (
		<div style={{position: 'absolute', right: 46, top: 46, ...card, padding: '6px 24px 6px 12px', display: 'flex', alignItems: 'center', gap: 10, fontSize: 40, transform: `scale(${bump})`, background: '#FFE3EC'}}>
			<svg width={62} height={76} viewBox="-46 -58 92 140"><Meat x={0} y={0} rot={20} /></svg>
			<span>Ada's meat: {n}</span>
		</div>
	);
};

const NylonDream: React.FC<{t: number}> = ({t}) => (
	<Pop t={t} a={A(19, 'keep')} b={E(19, 0.2)} left={560} top={50} rot={0}>
		<svg width={820} height={470} viewBox="0 0 820 470">
			<path d="M80 330 Q0 300 40 220 Q0 120 110 100 Q160 10 290 40 Q400 -10 510 40 Q650 10 700 110 Q820 140 780 240 Q820 340 700 360 Q640 430 520 390 Q400 440 290 390 Q150 430 80 330 Z" fill="#fff" stroke={K} strokeWidth={6} />
			<circle cx={730} cy={410} r={22} fill="#fff" stroke={K} strokeWidth={5} /><circle cx={780} cy={446} r={13} fill="#fff" stroke={K} strokeWidth={5} />
			<rect x={150} y={90} width={90} height={270} fill="#2C3E6B" stroke={K} strokeWidth={5} /><rect x={565} y={90} width={90} height={270} fill="#2C3E6B" stroke={K} strokeWidth={5} />
			<path d="M120 360 L690 360" stroke={K} strokeWidth={6} />
			{Array.from({length: 16}).map((_, i) => { const y = ((t * 420 + i * 67) % 270) + 80; return <path key={i} d={`M${130 + i * 36} ${y} l-8 26`} stroke="#3E6FB0" strokeWidth={5} strokeLinecap="round" />; })}
			<g transform="translate(330,95)"><Tobi height={270} pose="crossed" expr="sad" /></g>
			<path d="M300 362 Q300 90 402 76 Q504 90 504 362 Z" fill="#BEE3F5" opacity={0.45} /><path d="M300 362 Q300 90 402 76 Q504 90 504 362 Z M345 180 Q350 130 380 112" fill="none" stroke={K} strokeWidth={5} strokeLinecap="round" />
		</svg>
	</Pop>
);

const BigBoyMemory: React.FC<{t: number}> = ({t}) => (
	<Pop t={t} a={A(27, 'generator')} b={E(27, 0.7)} left={1010} top={40} rot={0}>
		<svg width={640} height={430} viewBox="0 0 640 430">
			<path d="M70 300 Q-10 260 40 180 Q20 70 140 70 Q220 -10 330 40 Q450 -10 520 70 Q640 90 600 200 Q640 300 520 320 Q440 390 330 350 Q180 400 70 300 Z" fill="#FFF3B0" stroke={K} strokeWidth={6} />
			<circle cx={56} cy={362} r={22} fill="#FFF3B0" stroke={K} strokeWidth={5} /><circle cx={18} cy={404} r={12} fill="#FFF3B0" stroke={K} strokeWidth={5} />
			<g transform={`translate(0,${Math.sin(t * 5) * 8})`}>
				<path d="M210 210 Q110 190 96 110 Q170 110 220 170 Z M430 210 Q530 190 544 110 Q470 110 420 170 Z" fill="#fff" stroke={K} strokeWidth={5} strokeLinejoin="round" />
				<Generator x={200} y={110} />
				<ellipse cx={320} cy={82} rx={60} ry={14} fill="none" stroke="#C99A55" strokeWidth={9} />
			</g>
		</svg>
	</Pop>
);

const Listing: React.FC<{t: number}> = ({t}) => (
	<Pop t={t} a={A(29, 'exchange')} b={E(29, 0.2)} left={90} top={24} rot={-2}>
		<div style={{...card, padding: 20, display: 'flex', gap: 26, alignItems: 'center'}}>
			<div style={{width: 230, height: 250, background: '#9EC9F0', border: `5px solid ${K}`, borderRadius: 14, overflow: 'hidden', position: 'relative'}}><div style={{position: 'absolute', left: -20, top: 14}}><Tobi height={540} pose="crossed" expr="annoyed" /></div></div>
			<div style={{fontSize: 44, lineHeight: 1.25}}>
				<div style={{fontSize: 56, fontWeight: 700, color: '#D8403A'}}>FOR SWAP</div>
				1 big brother<br />{t >= A(29, 'Fifteen') ? '15 years old, used' : ' '}<br />{t >= A(29, 'Drinks') ? 'Drinks too much' : ' '}
			</div>
		</div>
	</Pop>
);

const Poll: React.FC<{t: number}> = ({t}) => {
	const btn = (label: string, c: string, a: number) => <div style={{...card, background: c, color: '#fff', fontSize: 84, fontWeight: 700, padding: '18px 50px', transform: `scale(${popIn((t - a) / 0.35)})`}}>{label}</div>;
	if (t < A(30, 'Keep') - 0.05 || t >= TL.endCardStart) return null;
	return <div style={{position: 'absolute', left: 0, right: 0, top: 50, display: 'flex', gap: 60, justifyContent: 'center'}}>{btn('KEEP HIM', '#4C9A3C', A(30, 'Keep'))}{btn('SWAP HIM', '#D8403A', A(30, 'swap'))}</div>;
};

const PriceTag: React.FC<{t: number}> = ({t}) => {
	const on = (n: number) => t >= A(n) && t < E(n, 0.15);
	const n = on(1) ? 1 : on(20) ? 20 : 0;
	if (!n) return null;
	return <Pop t={t} a={A(n)} b={E(n, 0.15)} left={n === 1 ? 150 : 480} top={n === 1 ? 210 : 40} rot={n === 1 ? -8 : -4}><div style={{...card, background: '#F4D35E', fontWeight: 700, fontSize: 120, padding: '16px 60px 20px 100px', position: 'relative'}}><span style={{position: 'absolute', left: 32, top: 66, width: 34, height: 34, borderRadius: 40, background: '#fff', border: `5px solid ${K}`}} />₦20,000</div></Pop>;
};

const Cards: React.FC<{t: number}> = ({t}) => (
	<>
		<Pop t={t} a={A(5, 'sold')} b={E(5, 0.5)} left={190} top={130} rot={-10}><div style={{...card, border: '10px solid #D8403A', color: '#D8403A', fontSize: 150, fontWeight: 700, padding: '0 50px'}}>SOLD!</div></Pop>
		<Pop t={t} a={A(9, 'price')} b={E(9, 0.3)} left={140} top={190} rot={-3}><div style={{...card, padding: '20px 44px', fontSize: 64, textAlign: 'center'}}>PRICE<div style={{background: K, color: '#fff', fontSize: 50, padding: '6px 26px', borderRadius: 10}}>too painful to show</div></div></Pop>
		<Pop t={t} a={A(11, 'payment')} b={E(11, 0.4)} left={130} top={130} rot={-3}><div style={{...card, padding: '20px 40px', textAlign: 'center', fontSize: 54}}>ADA'S PRICE LIST<div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, fontSize: 60}}>1 advice = <svg width={90} height={130} viewBox="-46 -58 92 140"><Meat x={0} y={0} rot={20} /></svg></div></div></Pop>
		<Pop t={t} a={A(12, 'five')} b={A(12, 'Why', undefined, 'start', 0.3)} left={1240} top={170} rot={4}><div style={{...card, background: '#2C3247', color: '#E2574C', fontSize: 150, fontWeight: 700, padding: '4px 50px'}}>5:00</div></Pop>
		<Pop t={t} a={A(14, 'Just')} b={E(14, 0.3)} left={170} top={160} rot={-4}><div style={{...card, padding: '20px 44px', fontSize: 50}}>DAMAGE BILL<div style={{fontSize: 40, borderTop: `4px solid ${K}`, marginTop: 6, paddingTop: 8}}>What broke: ______<br />How much: ₦______<br />Daddy's chest: paining</div></div></Pop>
		<Pop t={t} a={A(15, 'cheap')} b={E(15, 0.3)} left={120} top={150} rot={-6}><div style={{...card, background: '#F4D35E', fontSize: 58, padding: '14px 40px', textAlign: 'center'}}>SPECIAL OFFER<div style={{fontSize: 40}}>low food · low water · no noise</div></div></Pop>
		<Pop t={t} a={A(23, 'who')} b={E(23, 0.4)} left={900} top={110} rot={5}><div style={{...card, background: '#fff', borderRadius: 60, fontSize: 60, padding: '20px 50px'}}>Offers so far: 0</div></Pop>
		<Pop t={t} a={A(28, 'wrong')} b={E(28, 0.35)} left={1080} top={90} rot={3}><div style={{...card, padding: '14px 40px', fontSize: 46, lineHeight: 1.4}}>Big Boy: gives light ✓<br />Tobi: finishes the rice ✓</div></Pop>
	</>
);

const TitleCard: React.FC<{t: number}> = ({t}) => {
	const p = t - TL.titleStart;
	if (p < 0 || t >= TL.titleEnd) return null;
	const out = t > TL.titleEnd - 0.25 ? (t - (TL.titleEnd - 0.25)) / 0.25 : 0;
	return (
		<AbsoluteFill style={{background: '#D45A88', justifyContent: 'center', alignItems: 'center', opacity: 1 - out, gap: 24, textAlign: 'center'}}>
			<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 44, color: '#FFE3EC', transform: `scale(${popIn((p + 0.15) / 0.3)})`}}>Family Style Funnies</div>
			<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 140, color: '#fff', transform: `scale(${popIn((p + 0.05) / 0.35)})`}}>Daddy Has Sold You</div>
			<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 52, color: '#F4D35E', transform: `scale(${popIn((p - 0.15) / 0.35)})`}}>a Tobi &amp; Ada story</div>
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
			<div style={{position: 'absolute', left: 120, bottom: 0}}><Tobi height={420} pose="crossed" expr="annoyed" look={1} /></div>
			<div style={{position: 'absolute', right: 120, bottom: 0}}><Ada height={360} pose="hip" expr="smug" look={-1} /></div>
		</AbsoluteFill>
	);
};

type Fx = {t: number; file: string; vol?: number};
const SFX: Fx[] = [
	{t: A(1, 'whole'), file: 'record-scratch', vol: 0.4},
	{t: TL.titleStart, file: 'whoosh-ding', vol: 0.6},
	{t: A(2, 'Fifteen'), file: 'pop', vol: 0.45},
	{t: A(2, 'Drinks'), file: 'pop', vol: 0.45},
	{t: A(2, 'Makes'), file: 'pop', vol: 0.45},
	{t: A(3, 'Tobi'), file: 'record-scratch', vol: 0.6},
	{t: A(4, 'refuses'), file: 'pop', vol: 0.45},
	{t: A(4, 'carry'), file: 'footsteps', vol: 0.5},
	{t: A(5, 'sold'), file: 'cupboard-close', vol: 0.8},
	{t: A(7, 'Fifteen'), file: 'pop', vol: 0.45},
	{t: A(7, 'Drinks'), file: 'pop', vol: 0.45},
	{t: A(7, 'Refuses'), file: 'pop', vol: 0.45},
	{t: E(8), file: 'sad-trombone', vol: 0.4},
	{t: A(11, 'payment'), file: 'ka-ching', vol: 0.6},
	{t: A(12, 'five'), file: 'bank-alert', vol: 0.45},
	{t: A(13), file: 'sparkle', vol: 0.5},
	{t: A(14, 'Just'), file: 'pop', vol: 0.5},
	{t: A(15, 'cheap'), file: 'sparkle', vol: 0.5},
	{t: A(16, 'Two'), file: 'ka-ching', vol: 0.6},
	{t: TL.scenes.find((s) => s.place === 'compound')!.start + 0.1, file: 'gate-creak', vol: 0.6},
	{t: A(17, 'wheelbarrow'), file: 'pop', vol: 0.6},
	{t: A(18, 'buyer'), file: 'record-scratch', vol: 0.5},
	{t: A(19, 'cash'), file: 'ka-ching', vol: 0.5},
	{t: A(19, 'keep'), file: 'pop', vol: 0.5},
	{t: REVEAL, file: 'whoosh-ding', vol: 0.6},
	{t: E(22, -0.1), file: 'generator-cough', vol: 0.6},
	{t: A(23, 'who'), file: 'pop', vol: 0.5},
	{t: E(25, 0.05), file: 'ka-ching', vol: 0.6},
	{t: DARK, file: 'cupboard-close', vol: 0.9},
	{t: A(27, 'generator'), file: 'holy-choir', vol: 0.45},
	{t: A(28, 'wrong'), file: 'pop', vol: 0.5},
	{t: A(29) - 0.3, file: 'phone-taps', vol: 0.5},
	{t: A(29, 'exchange'), file: 'record-scratch', vol: 0.5},
	{t: A(30, 'Keep'), file: 'pop', vol: 0.6},
	{t: A(30, 'swap'), file: 'pop', vol: 0.6},
	{t: TL.endCardStart, file: 'jingle', vol: 0.7},
];

const Layer: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>;

export const Ep05: React.FC = () => {
	const t = useCurrentFrame() / FPS;
	const cast = castAt(TL, ST, t);
	const cam = camAt(TL, ST, t, (who: Who, tt: number) => castAt(TL, ST, tt)[who]?.x ?? 960);
	const place = currentScene(TL, t).place;
	const yard = place === 'compound' || place === 'cold';
	const shakeT = [A(1), A(5, 'sold'), A(20), A(24)].map((s) => t - s).find((d) => d >= 0 && d < 0.4);
	const shake = shakeT === undefined ? 0 : Math.sin(shakeT * 90) * 12 * (1 - shakeT / 0.4);
	const order: Who[] = ['Jean', 'Cee', 'Gateman', 'Tobi', 'Ada'];
	const mop = place === 'kitchen' ? Math.sin(t * 7) * 60 : 0;
	const fly = Math.min(1, Math.max(0, (t - REVEAL) / 0.6));
	return (
		<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
			<AbsoluteFill style={{transform: `translate(${960 + shake}px, 540px) scale(${cam.z}) translate(${-cam.fx}px, ${-(cam.fy ?? 540)}px)`, transformOrigin: '0 0'}}>
				{place === 'passage' && <Passage />}
				{place === 'bedroom' && <Bedroom />}
				{place === 'kitchen' && <Kitchen />}
				{yard && <Compound />}
				{place === 'night' && <Home />}
				{yard && (
					<Layer>
						<Generator x={910} y={700} shake={t > E(22, -0.1) && t < E(22, 1.6) ? Math.sin(t * 80) * 5 : 0} />
						{place === 'cold' || fly < 1 ? <g transform={place === 'cold' ? '' : `translate(${fly * 260},${-fly * 1000}) rotate(${fly * 50} 1030 800)`}><Tarp x={910} y={700} /></g> : null}
						{t > E(22, -0.1) && t < E(22, 1.8) && [0, 1, 2].map((i) => { const p = (t - E(22, -0.1)) * 0.8 - i * 0.25; return p > 0 && p < 1 ? <circle key={i} cx={1150 + p * 60} cy={760 - p * 160} r={16 + p * 30} fill="#8E96A3" stroke={K} strokeWidth={4} opacity={1 - p * 0.6} /> : null; })}
					</Layer>
				)}
				{place === 'night' && t >= DARK && <div style={{position: 'absolute', left: -200, top: -200, width: 2400, height: 1500, background: 'rgba(20,24,48,0.72)'}} />}
				{place === 'night' && (
					<Layer>
						{t >= DARK && <circle cx={960} cy={560} r={400} fill="#F4D35E" opacity={0.1} />}
						{t >= DARK && <circle cx={960} cy={560} r={240} fill="#F4D35E" opacity={0.13} />}
						<g transform="translate(0,-60)"><rect x={935} y={530} width={50} height={80} rx={8} fill={t >= DARK + 0.5 ? '#FFF3B0' : '#F7EEDC'} stroke={K} strokeWidth={5} />
						<path d="M945 530 Q960 490 975 530" fill="none" stroke={K} strokeWidth={6} /><rect x={927} y={606} width={66} height={18} rx={5} fill="#2E7D4F" stroke={K} strokeWidth={5} /></g>
					</Layer>
				)}
				{place === 'kitchen' && cast.Tobi && (
					<Layer>
						<path d={`M${cast.Tobi.x + 104 - mop * 0.4} 690 L${cast.Tobi.x + 104 + mop} 62`} stroke={K} strokeWidth={20} strokeLinecap="round" />
						<path d={`M${cast.Tobi.x + 104 - mop * 0.4} 690 L${cast.Tobi.x + 104 + mop} 62`} stroke="#C99A55" strokeWidth={11} strokeLinecap="round" />
						<path d={`M${cast.Tobi.x + 34 + mop} 14 L${cast.Tobi.x + 174 + mop} 14 L${cast.Tobi.x + 150 + mop} 74 L${cast.Tobi.x + 58 + mop} 74 Z`} fill="#fff" stroke={K} strokeWidth={5} strokeLinejoin="round" />
						{[0, 1, 2].map((i) => { const p = (t * 1.1 + i / 3) % 1; return <path key={i} d={`M${cast.Tobi!.x + 130 + i * 50} ${80 + p * 760} q-12 24 0 32 q12 -8 0 -32`} fill="#9EC9F0" stroke={K} strokeWidth={3} />; })}
					</Layer>
				)}
				{order.map((who) => cast[who] && <Actor key={who} who={who} s={cast[who]!} mouth={mouthAt(TL, who, t)} t={t} extra={who === 'Jean' ? {shoes: 'slippers'} : undefined} />)}
				<Layer>
					{place === 'passage' && t < A(4, 'carry') && !(t > A(3, 'That') && t < A(4)) && <path d="M828 606 L896 594 L896 664 L828 652 Z" fill="#9EC9F0" stroke={K} strokeWidth={5} strokeLinejoin="round" />}
					{place === 'kitchen' && <g transform={`translate(${cast.Tobi!.x + 150},850)`}><path d="M0 0 L100 0 L86 100 L14 100 Z" fill="#E2574C" stroke={K} strokeWidth={5} strokeLinejoin="round" /><ellipse cx={50} cy={0} rx={50} ry={13} fill="#9EC9F0" stroke={K} strokeWidth={5} /></g>}
					{place === 'kitchen' && cast.Ada && cast.Ada.x > -100 && <g transform={`translate(${cast.Ada.x - 105},790)`}><Meat x={-6} y={-14} s={0.7} rot={-25} /><Meat x={36} y={-14} s={0.7} rot={20} /><ellipse cx={14} cy={24} rx={62} ry={15} fill="#fff" stroke={K} strokeWidth={5} /></g>}
					{yard && <Wheelbarrow x={1660} y={790} />}
					{place === 'compound' && cast.Ada && <Meat x={cast.Ada.x + 22} y={735 + (t > A(25) ? Math.sin(t * 12) * 6 : 0)} s={0.75} rot={25} />}
					{place === 'night' && t >= DARK + 1 && t < A(28, 'wrong') && cast.Tobi && <g transform={`translate(${cast.Tobi.x + 66},690) rotate(${Math.sin(t * 14) * 18})`}><path d="M0 60 L0 0" stroke={K} strokeWidth={12} strokeLinecap="round" /><path d="M-46 0 Q-50 -70 0 -76 Q50 -70 46 0 Z" fill="#E8762D" stroke={K} strokeWidth={5} /><path d="M-22 -8 L-20 -60 M0 -8 L0 -66 M22 -8 L20 -60" stroke="#C95A16" strokeWidth={5} /></g>}
				</Layer>
			</AbsoluteFill>
			<PlaceLabel tl={TL} t={t} names={PLACES} />
			<Clues t={t} />
			<PriceTag t={t} />
			<Cards t={t} />
			<NylonDream t={t} />
			<BigBoyMemory t={t} />
			<Listing t={t} />
			<Poll t={t} />
			<MeatCounter t={t} />
			<Captions tl={TL} t={t} gap={0.2} />
			<TitleCard t={t} />
			<EndCard t={t} />
			{TL.lines.map((l) => (
				<Sequence key={l.n} from={Math.round(l.start * FPS)} durationInFrames={Math.ceil((l.end - l.start) * FPS) + 3}>
					<Audio src={staticFile(`ep05/voice/${l.file}`)} trimBefore={Math.round(l.clip * FPS)} />
				</Sequence>
			))}
			{TL.scenes.map((s, i) => (
				<Sequence key={'amb' + i} from={Math.round(s.start * FPS)} durationInFrames={Math.round((s.end - s.start) * FPS)}>
					<Audio src={staticFile(`sfx/${s.place === 'kitchen' ? 'kitchen-tone' : s.place === 'compound' || s.place === 'cold' ? 'traffic' : 'room-tone'}.mp3`)} volume={s.place === 'compound' || s.place === 'cold' ? 0.12 : 0.18} loop />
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
