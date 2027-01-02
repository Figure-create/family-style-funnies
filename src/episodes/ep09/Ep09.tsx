// Episode 9: "The Meat Detective" — meat is missing from the pot, and only two people live in the house.
import React from 'react';
import {AbsoluteFill, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {loadHouseFonts} from '../../fonts/fonts';
import script from '../../../episodes/ep09-the-meat-detective/script.json';
import timings from '../../../episodes/ep09-the-meat-detective/timings.json';
import {Audio, FPS, Who, Staging, Timeline, CastState, buildTimeline, at, castAt, mouthAt, camAt, currentScene, Actor, Captions, PlaceLabel, popIn} from '../../engine/engine';
import {Home, Kitchen, StoreRoom, BoardWall, NightTint, Dining, DiningTable} from '../../backgrounds/backgrounds';
import {K, Jean, Cee} from '../../characters/characters';
import {Meat, MeatPot, Cabbage, OnJean, OnCee, DetectiveHat, Bonnet, Magnifier} from '../../props/props';

loadHouseFonts();

const PAUSE: Record<number, number> = {1: 0.25, 2: 0.55, 3: 0.45, 4: 0.3, 5: 0.5, 6: 0.75, 7: 0.5, 9: 0.35, 10: 0.5, 11: 0.35, 12: 0.7, 13: 0.45, 14: 0.45, 15: 0.9, 16: 0.5, 17: 0.5, 18: 0.45, 19: 0.4, 20: 0.35, 21: 0.5, 22: 0.9, 23: 0.7, 24: 0.5, 25: 0.9, 26: 0.5, 27: 1.9, 28: 0.55, 29: 0.8, 30: 1.1};
const ESTABLISH: Record<number, number> = {3: 0.4, 8: 0.8, 13: 0.6, 17: 0.6, 23: 1.2, 25: 1.0, 28: 0.35};
export const TL: Timeline = buildTimeline(script.map((l: any) => ({...l, pause: PAUSE[l.n], establish: ESTABLISH[l.n]})), timings as any, {title: 1.6, establish: 0.6, gap: 0.22, endHold: 0.3, endCard: 5, cold: 2, trim: true});
export const EP09_FRAMES = Math.ceil(TL.duration * FPS);
const A = (line: number, word?: string, occ?: number, edge?: 'start' | 'end', offset?: number) => at(TL, {line, word, occ, edge, offset});
const E = (line: number, offset = 0) => A(line, undefined, undefined, 'end', offset);
const sceneStart = (p: string) => TL.scenes.find((s) => s.place === p)!.start;
const PLACES: Record<string, string> = {kitchen: 'The crime scene', store: 'The interrogation room', board: 'Detective headquarters', video: 'The next morning', dinner: 'Her punishment', night: "2 o'clock", last: 'Morning again'};

const CEE_TAKES = E(26, 0.1), BITE = E(27, 0.25);

const ST: Staging = {
	speakerZoom: 1.14,
	sceneCast: {
		cold: {Jean: {x: 640, pose: 'up', expr: 'angry', look: 1}, Cee: {x: 1230, pose: 'down', expr: 'shocked', look: -1}},
		kitchen: {Jean: {x: 640, pose: 'down', expr: 'annoyed', look: 1}, Cee: {x: 1230, pose: 'down', expr: 'neutral', look: -1}},
		store: {Jean: {x: 780, pose: 'hip', expr: 'annoyed', look: 1}, Cee: {x: 1240, pose: 'down', expr: 'shocked', look: -1}},
		board: {Jean: {x: 440, pose: 'down', expr: 'smug', look: 1}, Cee: {x: 1450, pose: 'down', expr: 'neutral', look: -1}},
		video: {Jean: {x: 640, pose: 'down', expr: 'smug', look: 1}, Cee: {x: 1180, pose: 'phone', expr: 'neutral', look: -1}},
		dinner: {Jean: {x: 660, pose: 'down', expr: 'sad', look: 0}, Cee: {x: 1260, pose: 'down', expr: 'happy', look: -1}},
		night: {Jean: {x: -240, pose: 'sleepwalk', expr: 'asleep', look: 0}, Cee: {x: 1250, pose: 'down', expr: 'smug', look: -1}},
		last: {Jean: {x: 640, pose: 'up', expr: 'angry', look: 1}, Cee: {x: 1230, pose: 'down', expr: 'shocked', look: -1}},
	},
	beats: {
		1: [{cam: {z: 1.6, fx: 660, fy: 500}, cast: {Jean: {pose: 'up', expr: 'angry'}}}, {at: 'Somebody', cam: {z: 1.2, fx: 900, fy: 560}, cast: {Jean: {pose: 'point', expr: 'angry'}, Cee: {pose: 'cheer', expr: 'shocked'}}}, {at: 'meat', cam: {z: 1.75, fx: 660, fy: 490}, cast: {Jean: {pose: 'stop', expr: 'angry'}}}],
		2: [{cam: {z: 1.5, fx: 1210, fy: 510}, cast: {Cee: {pose: 'shrug', expr: 'confused'}, Jean: {expr: 'annoyed'}}}, {at: 'two', cam: 'wide', cast: {Jean: {pose: 'crossed', expr: 'annoyed'}}}],
		3: [{cam: {z: 1.25, fx: 800, fy: 560}, cast: {Jean: {pose: 'hip', expr: 'annoyed'}}}, {at: 'ten', cam: {z: 1.45, fx: 820, fy: 560}, cast: {Jean: {pose: 'present', expr: 'sad'}}}, {at: 'This', cam: 'wide', cast: {Jean: {pose: 'point', expr: 'angry'}}}, {at: 'seven', cam: {z: 1.7, fx: 660, fy: 490}, cast: {Jean: {pose: 'stop', expr: 'angry'}}}],
		4: [{cam: {z: 1.7, fx: 1210, fy: 490}, cast: {Cee: {pose: 'plead', expr: 'shocked'}}}],
		5: [{cam: 'wide', cast: {Jean: {pose: 'chest', expr: 'smug'}}}, {at: 'faces', cast: {Jean: {pose: 'chest', expr: 'sad', look: 0}}}],
		6: [{cam: {z: 1.55, fx: 1210, fy: 500}, cast: {Cee: {pose: 'shrug', expr: 'neutral', look: 1}}}, {at: 'evaporated', cast: {Cee: {pose: 'shrug', expr: 'sweet'}, Jean: {expr: 'annoyed'}}}, {at: 1.75, cam: {z: 1.9, fx: 660, fy: 490}, cast: {Cee: {expr: 'shocked'}, Jean: {expr: 'annoyed', look: 0}}}],
		7: [{cam: {z: 1.4, fx: 740, fy: 530}, cast: {Jean: {pose: 'hip', expr: 'annoyed'}}}, {at: 'Cee', cam: 'wide', cast: {Jean: {pose: 'point', expr: 'angry'}, Cee: {expr: 'shocked'}}}, {at: 'Follow', cast: {Jean: {x: 360, pose: 'up', expr: 'annoyed', look: -1}, Cee: {pose: 'plead', expr: 'sad'}}}],
		8: [{cam: {z: 1.35, fx: 900, fy: 540}, cast: {Jean: {pose: 'point', expr: 'annoyed'}}}, {at: "two", cam: {z: 1.75, fx: 1210, fy: 500}, cast: {Cee: {expr: 'shocked'}}}],
		9: [{cam: {z: 1.55, fx: 1220, fy: 510}, cast: {Cee: {pose: 'cheer', expr: 'shocked'}}}, {at: 'witness', cam: {z: 1.2, fx: 1010, fy: 550}, cast: {Cee: {pose: 'point', expr: 'happy', flip: true}, Jean: {expr: 'confused'}}}],
		10: [{cam: {z: 1.6, fx: 800, fy: 500}, cast: {Jean: {pose: 'crossed', expr: 'annoyed'}, Cee: {flip: false}}}, {at: 'Open', cam: {z: 1.35, fx: 1110, fy: 530}, cast: {Jean: {x: 980, pose: 'point', expr: 'annoyed'}, Cee: {expr: 'shocked'}}}, {at: 'Your', occ: 2, cam: {z: 1.9, fx: 1180, fy: 510}, cast: {Jean: {pose: 'point', expr: 'confused'}}}, {at: 'Too', cam: {z: 1.7, fx: 1000, fy: 490}, cast: {Jean: {pose: 'chest', expr: 'smug'}}}, {at: 'Only', cam: {z: 1.25, fx: 1060, fy: 550}, cast: {Jean: {x: 800, pose: 'stop', expr: 'smug'}, Cee: {expr: 'shocked'}}}],
		11: [{cam: {z: 1.35, fx: 1180, fy: 540}, cast: {Cee: {pose: 'shrug', expr: 'confused'}}}, {at: 'clean', cam: {z: 1.55, fx: 1220, fy: 510}, cast: {Cee: {pose: 'plead', expr: 'shocked'}}}, {at: 'still', cam: {z: 1.75, fx: 1220, fy: 500}, cast: {Cee: {pose: 'angry', expr: 'shocked'}}}],
		12: [{cam: {z: 1.7, fx: 820, fy: 490}, cast: {Jean: {pose: 'hip', expr: 'happy'}}}, {at: 'law', cam: 'wide', cast: {Cee: {pose: 'facepalm', expr: 'tired'}, Jean: {pose: 'chest', expr: 'smug'}}}],
		13: [{cam: {z: 1.15, fx: 840, fy: 500}, cast: {Jean: {pose: 'point', expr: 'smug'}}}, {at: 'Cee', cam: {z: 1.35, fx: 800, fy: 430}, cast: {Jean: {pose: 'point', expr: 'annoyed'}}}, {at: 'And', cam: {z: 1.35, fx: 1000, fy: 430}, cast: {Cee: {expr: 'confused'}}}, {at: 'hoodie', cam: 'wide', cast: {Cee: {pose: 'plead', expr: 'shocked', look: 0}}}],
		14: [{cam: {z: 1.5, fx: 1400, fy: 510}, cast: {Cee: {pose: 'angry', expr: 'shocked'}}}, {at: 'all', cam: 'wide', cast: {Cee: {pose: 'plead', expr: 'shocked'}, Jean: {pose: 'chest', expr: 'shocked'}}}],
		15: [{cam: {z: 1.7, fx: 480, fy: 490}, cast: {Jean: {pose: 'chest', expr: 'shocked', look: 0}}}, {at: 'working', cam: {z: 1.15, fx: 880, fy: 500}, cast: {Jean: {pose: 'up', expr: 'shocked'}, Cee: {pose: 'facepalm', expr: 'tired'}}}],
		16: [{cam: {z: 1.55, fx: 1420, fy: 510}, cast: {Cee: {pose: 'angry', expr: 'angry'}}}, {at: 'phone', cam: {z: 1.3, fx: 1260, fy: 540}, cast: {Cee: {pose: 'phone', expr: 'smug'}}}, {at: 'Then', cam: 'wide', cast: {Cee: {pose: 'point', expr: 'smug', look: 0}, Jean: {pose: 'crossed', expr: 'smug'}}}],
		17: [{cam: {z: 1.45, fx: 700, fy: 510}, cast: {Jean: {pose: 'chest', expr: 'smug'}}}, {at: 'signed', cam: {z: 1.2, fx: 900, fy: 550}, cast: {Jean: {pose: 'present', expr: 'happy'}}}, {at: 'only', cast: {Jean: {pose: 'point', expr: 'smug'}, Cee: {expr: 'shocked'}}}],
		18: [{cam: {z: 1.5, fx: 1180, fy: 510}, cast: {Cee: {pose: 'phone', expr: 'neutral', look: -1}}}],
		19: [{cam: {z: 1.55, fx: 670, fy: 500}, cast: {Jean: {pose: 'stop', expr: 'shocked', look: 0}, Cee: {pose: 'phone', expr: 'smug'}}}, {at: 'slippers', cast: {Jean: {pose: 'chest', expr: 'sweet', look: 0}}}],
		20: [{cam: {z: 1.55, fx: 1180, fy: 500}, cast: {Cee: {pose: 'phone', expr: 'happy'}}}],
		21: [{cam: {z: 1.7, fx: 660, fy: 490}, cast: {Jean: {pose: 'up', expr: 'shocked'}}}, {at: 'My', cam: {z: 1.7, fx: 720, fy: 490}, cast: {Jean: {pose: 'chest', expr: 'shocked'}, Cee: {x: 1400, expr: 'happy'}}}, {at: 'sleep', cam: {z: 1.8, fx: 715, fy: 490}, cast: {Jean: {pose: 'up', expr: 'shocked'}}}, {at: 'Then', cam: {z: 1.2, fx: 920, fy: 550}, cast: {Jean: {pose: 'stop', expr: 'happy'}, Cee: {expr: 'confused'}}}, {at: 'not', cast: {Jean: {pose: 'present', expr: 'sweet', look: 0}}}],
		22: [{cam: {z: 1.5, fx: 1300, fy: 500}, cast: {Cee: {pose: 'point', expr: 'smug', look: -1}, Jean: {expr: 'shocked'}}}, {at: 'vegetables', cam: 'wide', cast: {Cee: {pose: 'shrug', expr: 'happy'}, Jean: {pose: 'up', expr: 'sad'}}}],
		23: [{cam: {z: 1.45, fx: 720, fy: 560}, cast: {Jean: {expr: 'sad'}}}, {at: 'cabbage', cam: {z: 1.8, fx: 690, fy: 640}, cast: {Jean: {expr: 'sad'}}}, {at: 'me', cam: {z: 1.6, fx: 690, fy: 580}, cast: {Jean: {expr: 'shocked'}}}],
		24: [{cam: {z: 1.3, fx: 1180, fy: 560}, cast: {Cee: {pose: 'shrug', expr: 'happy'}}}, {at: 'guard', cam: 'wide', cast: {Cee: {pose: 'cheer', expr: 'smug', look: 0}, Jean: {expr: 'annoyed'}}}],
		25: [{cam: {z: 1.45, fx: 1170, fy: 530}, cast: {Cee: {pose: 'down', expr: 'smug'}}}, {at: 'She', cam: 'wide', cast: {Jean: {x: 330}, Cee: {pose: 'down', expr: 'shocked'}}}, {at: 'Nobody', cam: {z: 1.35, fx: 1160, fy: 540}, cast: {Cee: {pose: 'cheer', expr: 'angry'}}}],
		26: [{cam: {z: 1.15, fx: 900, fy: 560}, cast: {Jean: {x: 800}, Cee: {expr: 'shocked'}}}, {at: 'Take', cam: {z: 1.5, fx: 960, fy: 540}, cast: {Jean: {pose: 'offer', expr: 'asleep'}, Cee: {expr: 'confused'}}}, {at: "don't", cam: {z: 1.8, fx: 860, fy: 490}, cast: {Jean: {pose: 'offer', expr: 'asleep'}, Cee: {expr: 'shocked', look: 0}}}],
		27: [{cam: {z: 1.65, fx: 1180, fy: 500}, cast: {Cee: {pose: 'point', expr: 'sweet', look: 0}, Jean: {pose: 'sleepwalk'}}}, {at: BITE - A(27) + 0.05, cam: {z: 1.2, fx: 1000, fy: 560}, cast: {Cee: {pose: 'plead', expr: 'happy'}, Jean: {pose: 'chest', expr: 'asleep'}}}],
		28: [{cam: {z: 1.6, fx: 660, fy: 500}, cast: {Jean: {pose: 'up', expr: 'angry'}, Cee: {look: 0}}}, {at: 'Somebody', cam: {z: 1.2, fx: 900, fy: 560}, cast: {Jean: {pose: 'point', expr: 'angry'}}}, {at: 'finished', cam: 'wide', cast: {Jean: {pose: 'up', expr: 'angry'}, Cee: {look: 1}}}],
		29: [{cam: {z: 1.8, fx: 1210, fy: 490}, cast: {Cee: {pose: 'shrug', expr: 'shocked', look: 1}, Jean: {expr: 'annoyed'}}}, {at: 'evaporated', cast: {Cee: {pose: 'shrug', expr: 'sweet'}}}],
		30: [{cam: 'wide', cast: {Cee: {pose: 'point', expr: 'smug', look: 0}, Jean: {pose: 'crossed', expr: 'annoyed', look: 0}}}, {at: 'Jean', cast: {Jean: {pose: 'point', expr: 'annoyed', look: 1}, Cee: {pose: 'shrug', expr: 'happy', look: 0}}}],
	},
};

const Layer: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>;
const clamp = (p: number) => Math.max(0, Math.min(1, p));
const mix = (a: number, b: number, p: number) => a + (b - a) * clamp(p);

// ── the night recording ──
const Hud: React.FC<{t: number; clock: string}> = ({t, clock}) => (
	<Layer>
		<path d="M60 170 L60 60 L170 60 M1750 60 L1860 60 L1860 170 M1860 780 L1860 890 L1750 890 M170 890 L60 890 L60 780" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" />
		{t % 1 < 0.6 && <circle cx={118} cy={124} r={20} fill="#E2574C" stroke="#fff" strokeWidth={5} />}
		<text x={152} y={143} fontFamily="Fredoka" fontWeight={700} fontSize={56} fill="#fff" stroke={K} strokeWidth={10} paintOrder="stroke">REC</text>
		<text x={1810} y={143} textAnchor="end" fontFamily="Fredoka" fontWeight={700} fontSize={56} fill="#fff" stroke={K} strokeWidth={10} paintOrder="stroke">{clock}</text>
	</Layer>
);
// lit: 0 a black shape, 1 slippers visible, 2 the whole thief visible
const Footage: React.FC<{t: number; x: number; lit: number; z?: number; fx?: number; fy?: number; eating?: boolean}> = ({t, x, lit, z = 1, fx = 960, fy = 540, eating}) => {
	const s: CastState = {x, pose: eating ? 'chest' : 'sleepwalk', expr: 'asleep', look: 0};
	const bob = eating ? 0 : Math.abs(Math.sin(t * 7)) * -12;
	const body = <><Actor who="Jean" s={s} mouth={eating ? Math.abs(Math.sin(t * 9)) * 0.7 : 0} t={t} extra={{shoes: 'slippers'}} /><Layer><OnJean x={x} t={t}><Bonnet />{eating && <Meat x={112} y={132} s={0.52} rot={-40} />}</OnJean></Layer></>;
	return (
		<div style={{position: 'absolute', inset: 0, width: 1920, height: 1080, overflow: 'hidden', background: '#000'}}>
			<div style={{position: 'absolute', width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(960px,540px) scale(${z}) translate(${-fx}px,${-fy}px)`}}>
				<Kitchen /><NightTint />
				<Layer><MeatPot x={930} y={632} s={0.95} lid={eating ? 1 : 0} meats={3} /></Layer>
				<div style={{position: 'absolute', width: 1920, height: 1080, transform: `translateY(${bob}px)`}}>
					{lit < 2 && <div style={{position: 'absolute', width: 1920, height: 1080, filter: 'brightness(0.13)'}}>{body}</div>}
					{lit >= 1 && <div style={{position: 'absolute', width: 1920, height: 1080, clipPath: lit < 2 ? 'inset(908px 0 0 0)' : undefined}}>{body}</div>}
				</div>
			</div>
			<Hud t={t} clock="02:00" />
		</div>
	);
};
const FOOT1: [number, number] = [A(18, 'thief') - 0.1, A(19) - 0.1];
const FOOT2: [number, number] = [A(20, 'also') - 0.05, A(21) - 0.05];
const FullFootage: React.FC<{t: number}> = ({t}) => {
	if (t >= FOOT1[0] && t < FOOT1[1]) {
		const walk = clamp((t - FOOT1[0]) / (A(18, 'entering', 1, 'end') + 0.3 - FOOT1[0]));
		const zp = clamp((t - A(18, 'wearing')) / 0.5), e = zp * zp * (3 - 2 * zp);
		return <Footage t={t} x={mix(-180, 620, walk)} lit={t >= A(18, 'slippers') - 0.1 ? 1 : 0} z={1 + 1.6 * e} fx={mix(960, 620, e)} fy={mix(540, 830, e)} />;
	}
	if (t >= FOOT2[0] && t < FOOT2[1]) {
		const zp = clamp((t - A(20, 'wearing')) / 0.45), e = zp * zp * (3 - 2 * zp);
		return <Footage t={t} x={700} lit={t >= A(20, 'face') - 0.05 ? 2 : 0} z={1 + 1.1 * e} fx={mix(960, 760, e)} fy={mix(540, 560, e)} />;
	}
	return null;
};

// ── cards ──
const Pop: React.FC<{t: number; a: number; b: number; children: React.ReactNode; top?: number; left?: number; right?: number; rot?: number}> = ({t, a, b, children, top = 60, left, right, rot = -3}) => {
	if (t < a - 0.05 || t > b) return null;
	const s = popIn((t - a + 0.05) / 0.32) * (t > b - 0.2 ? Math.max(0, (b - t) / 0.2) : 1);
	return <div style={{position: 'absolute', top, left, right}}><div style={{transform: `scale(${s}) rotate(${rot}deg)`}}>{children}</div></div>;
};
const card: React.CSSProperties = {background: '#FFFDF4', border: `6px solid ${K}`, boxShadow: '0 10px 0 rgba(0,0,0,.28)', fontFamily: 'Fredoka', fontWeight: 600, color: K, borderRadius: 20, whiteSpace: 'nowrap', padding: '14px 40px'};
const red = '#D8403A', green = '#3F8A33', blue = '#3E6FB0';
const Head: React.FC<{c?: string; children: React.ReactNode}> = ({c = red, children}) => <div style={{fontSize: 46, fontWeight: 700, color: c}}>{children}</div>;
const Row: React.FC<{on?: boolean; size?: number; children: React.ReactNode}> = ({on = true, size = 46, children}) => <div style={{fontSize: size, lineHeight: 1.35, opacity: on ? 1 : 0}}>{children}</div>;

const Face: React.FC<{x: number; y: number; gone: boolean; i: number; name: string}> = ({x, y, gone, i, name}) => (
	<g>
		<g opacity={gone ? 0.2 : 1}><Meat x={x} y={y} s={0.95} rot={i % 2 ? 8 : -8} />
			{[-11, 11].map((d) => <g key={d}><circle cx={x + d} cy={y - 14} r={8} fill="#fff" stroke={K} strokeWidth={3} /><circle cx={x + d} cy={y - 13} r={3.5} fill={K} /></g>)}
			<path d={`M${x - 9} ${y + 6} Q${x} ${y + 15} ${x + 9} ${y + 6}`} stroke={K} strokeWidth={4} fill="none" strokeLinecap="round" /></g>
		{gone && <path d={`M${x - 32} ${y - 40} L${x + 32} ${y + 36} M${x + 32} ${y - 40} L${x - 32} ${y + 36}`} stroke={red} strokeWidth={11} strokeLinecap="round" />}
		<text x={x} y={y + 106} textAnchor="middle" fontFamily="Fredoka" fontWeight={600} fontSize={27} fill={K}>{name}</text>
	</g>
);
const NAMES = ['Big Joe', 'Sandra', 'Uncle', 'Tender', 'Chief', 'Junior', 'Bones', 'Peppeh', 'Madam', 'Shakira'];
const Judgment: React.FC<{name: string}> = ({name}) => (
	<div style={{...card, textAlign: 'center', padding: '18px 44px 22px', borderRadius: 8}}>
		<Head>THE JUDGMENT</Head>
		<Row size={42}>Guilty person: <b style={{color: name ? red : '#9A9AA6', fontSize: name ? 62 : 42}}>{name || 'Cee (obviously)'}</b></Row>
		<Row size={42}>1 month of ONLY vegetables</Row>
		<div style={{fontSize: 38, color: '#8A6FC0', borderTop: `4px solid ${K}`, marginTop: 10, paddingTop: 6}}>Signed: Judge Jean</div>
	</div>
);
const Cards: React.FC<{t: number}> = ({t}) => {
	const n = t < A(3, 'This') ? Math.min(10, Math.max(0, Math.floor((t - A(3, 'counted')) / 0.07))) : t < A(3, 'seven') ? 10 : 7;
	return (
		<>
			<Pop t={t} a={A(3, 'counted')} b={E(3, 0.35)} right={110} top={60} rot={3}><div style={{...card, textAlign: 'center'}}><Head>MEAT COUNT</Head><div style={{fontSize: 130, fontWeight: 700, lineHeight: 1, color: n === 7 ? red : K}}>{n}</div><Row size={40}>{t >= A(3, 'This') ? 'this morning' : 'last night'}</Row></div></Pop>
			<Pop t={t} a={A(5, 'even')} b={E(5, 0.5)} left={330} top={40} rot={-1}><div style={{...card, padding: '10px 20px'}}><svg width={1200} height={200} viewBox="0 0 1200 200">{NAMES.map((nm, i) => <Face key={nm} i={i} x={62 + i * 119} y={72} name={nm} gone={[1, 4, 8].includes(i) && t >= A(5, 'faces')} />)}</svg></div></Pop>
			<Pop t={t} a={A(6, 'evaporated')} b={A(7, 'evaporate', 1, 'end')} left={90} top={70} rot={-4}><div style={{...card, textAlign: 'center'}}><Head c={blue}>CEE'S SCIENCE</Head><svg width={330} height={190} viewBox="0 0 330 190">{[0, 1, 2].map((i) => { const p = (t * 0.6 + i / 3) % 1; return <g key={i} opacity={1 - p}><Meat x={75 + i * 90} y={150 - p * 120} s={0.5} rot={p * 50 - 20} /></g>; })}<path d="M20 180 q12 -14 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" fill="none" stroke="#9EC9F0" strokeWidth={8} strokeLinecap="round" /></svg>{t >= A(7, 'not') && <div style={{fontSize: 70, fontWeight: 700, color: red, marginTop: -120, transform: 'rotate(-10deg)', WebkitTextStroke: '10px #fff', paintOrder: 'stroke fill'}}>REJECTED</div>}</div></Pop>
			<Pop t={t} a={A(9, 'witness')} b={A(10, 'Open') - 0.05} right={80} top={50} rot={3}><div style={{...card, textAlign: 'center'}}><Head c={blue}>THE WITNESS</Head><div style={{height: 210, width: 320, overflow: 'hidden', position: 'relative', margin: '0 auto'}}><div style={{position: 'absolute', left: -15, top: -10}}><Jean height={700} expr="asleep" /></div><svg width={320} height={210} style={{position: 'absolute', left: 0, top: 0}}>{[0, 1, 2].map((i) => { const p = (t * 0.7 + i / 3) % 1; return <text key={i} x={240 + p * 50} y={110 - p * 90} fontFamily="Fredoka" fontWeight={700} fontSize={30 + p * 34} fill={blue} opacity={1 - p}>Z</text>; })}</svg></div></div></Pop>
			<Pop t={t} a={A(10, 'Only')} b={E(10, 0.35)} left={80} top={60} rot={-3}><div style={card}><Head>EVIDENCE No. 1</Head><Row on={t >= A(10, 'man')}>Dental floss. Used.</Row><Row on={t >= A(10, 'flosses')}>Motive: <b>hiding meat</b></Row></div></Pop>
			<Pop t={t} a={A(11, 'dirty')} b={E(12, 0.5)} left={80} top={50} rot={-2}><div style={card}><Head c={blue}>JEAN'S LAW BOOK</Head><Row on={t >= A(11, 'guilty')}>Dirty teeth = <b style={{color: red}}>guilty</b></Row><Row on={t >= A(11, 'guilty', 2)}>Clean teeth = <b style={{color: red}}>guilty</b></Row><Row on={t >= A(12)}>No teeth = <b style={{color: red}}>very guilty</b></Row></div></Pop>
			<Pop t={t} a={A(16, 'record')} b={E(16, 0.3)} left={690} top={610} rot={2}><div style={{...card, padding: '8px 34px'}}><Row size={44}>🎥 Camera battery: <b style={{color: green}}>100%</b></Row></div></Pop>
			<Pop t={t} a={A(17, 'signed') - 0.1} b={E(17, 0.4)} right={70} top={40} rot={3}><Judgment name="" /></Pop>
			<Pop t={t} a={A(19, 'people')} b={E(19, 0.35)} right={110} top={80} rot={3}><div style={card}><Head c="#8A6FC0">JEAN'S DEFENCE</Head><Row>Slippers like these: <b>millions</b></Row><Row on={t >= A(19, 'slippers')}>In this house: <b style={{color: red}}>1 pair</b></Row></div></Pop>
			<Pop t={t} a={A(21, 'My')} b={A(21, 'Then') - 0.05} right={60} top={40} rot={2}><div style={{width: 800, height: 450, border: `8px solid ${K}`, borderRadius: 18, overflow: 'hidden', boxShadow: '0 10px 0 rgba(0,0,0,.28)', position: 'relative'}}><div style={{width: 1920, height: 1080, transform: `scale(${800 / 1920})`, transformOrigin: '0 0', position: 'absolute', left: 0, top: 0}}><Footage t={t} x={760} lit={2} eating z={1.45} fx={820} fy={560} /></div></div></Pop>
			<Pop t={t} a={A(21, 'innocent')} b={E(21, 0.35)} right={80} top={70} rot={3}><div style={card}><Head c="#8A6FC0">JEAN'S DEFENCE, PART 2</Head><Row>Body: in the kitchen</Row><Row on={t >= A(21, 'not')}>Jean: <b>not available</b></Row></div></Pop>
			<Pop t={t} a={A(22) - 0.05} b={E(22, 0.8)} left={70} top={40} rot={-3}><Judgment name="JEAN" /></Pop>
			<Pop t={t} a={A(24, 'guard')} b={E(24, 0.45)} left={90} top={60} rot={-3}><div style={card}><Head c={green}>POT SECURITY</Head><Row on={t >= A(24, 'that')}>Guard: Cee</Row><Row on={t >= A(24, 'with')}>Experience: <b style={{color: red}}>none</b></Row></div></Pop>
			<Pop t={t} a={BITE + 0.35} b={sceneStart('last') - 0.05} left={90} top={60} rot={-3}><div style={{...card, textAlign: 'center'}}><Head>MEAT COUNT</Head><div style={{fontSize: 130, fontWeight: 700, lineHeight: 1}}>{Math.max(0, 7 - Math.floor((t - BITE - 0.35) / 0.17))}</div></div></Pop>
			<Pop t={t} a={A(28, 'finished')} b={E(28, 0.3)} left={760} top={50} rot={2}><div style={{...card, textAlign: 'center'}}><Head>MEAT COUNT</Head><div style={{fontSize: 130, fontWeight: 700, lineHeight: 1, color: red}}>0</div></div></Pop>
		</>
	);
};
const Poll: React.FC<{t: number}> = ({t}) => {
	if (t < A(30, 'thief') - 0.05 || t >= TL.endCardStart) return null;
	const tag = (label: string, c: string, a: number, rot: number) => <div style={{...card, background: c, color: '#fff', fontSize: 84, fontWeight: 700, padding: '6px 50px 12px', transform: `scale(${popIn((t - a) / 0.35)}) rotate(${rot}deg)`}}>{label}</div>;
	return <div style={{position: 'absolute', left: 0, right: 0, top: 50, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 50}}>{tag('JEAN', '#9B85BD', A(30, 'Jean'), -4)}{tag('THIEF?', red, A(30, 'thief'), 0)}{tag('CEE', green, A(30, 'Cee'), 4)}</div>;
};

// ── detective board ──
const Photo: React.FC<{x: number; y: number; a: number; t: number; label: string; rot: number; children: React.ReactNode}> = ({x, y, a, t, label, rot, children}) => {
	const s = popIn((t - a) / 0.3);
	return s <= 0 ? null : (
		<div style={{position: 'absolute', left: x - 105, top: y - 130, width: 210, height: 262, transform: `scale(${s}) rotate(${rot}deg)`, background: '#fff', border: `5px solid ${K}`, boxSizing: 'border-box'}}>
			<div style={{position: 'absolute', left: 10, top: 10, width: 180, height: 180, background: '#9ED3F0', overflow: 'hidden', border: `3px solid ${K}`, boxSizing: 'border-box'}}>{children}</div>
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 8, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: label.length > 12 ? 23 : 32, color: K}}>{label}</div>
			<div style={{position: 'absolute', left: 90, top: -16, width: 24, height: 24, borderRadius: 20, background: red, border: `4px solid ${K}`}} />
		</div>
	);
};
const P = [A(13, 'Cee'), A(13, 'husband') - 0.15, A(13, 'man') - 0.1], STRING = A(15, 'working') - 0.1;
const Board: React.FC<{t: number}> = ({t}) => {
	const len = clamp((t - STRING) / 0.5);
	return (
		<>
			<Layer><text x={960} y={166} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={48} fill={K}>WHO ATE THE MEAT?</text></Layer>
			<Photo x={725} y={330} a={P[0]} t={t} label="CEE" rot={-4}><div style={{position: 'absolute', left: -70, top: -22}}><Cee height={560} expr="happy" /></div></Photo>
			<Photo x={960} y={345} a={P[1]} t={t} label="MY HUSBAND" rot={2}><div style={{position: 'absolute', left: -70, top: -22}}><Cee height={560} expr="sweet" pose="cheer" look={1} flip /></div></Photo>
			<Photo x={1195} y={330} a={P[2]} t={t} label="MAN IN GREEN HOODIE" rot={4}><div style={{position: 'absolute', left: -70, top: -75}}><Cee height={560} expr="smug" /></div><svg width={180} height={180} style={{position: 'absolute', left: 0, top: 0}}><rect x={36} y={24} width={112} height={34} fill={K} /></svg></Photo>
			{len > 0 && <Layer><path d="M725 205 L960 220 L1195 205 M725 205 Q960 330 1195 205" fill="none" stroke={red} strokeWidth={8} strokeDasharray={1200} strokeDashoffset={1200 * (1 - len)} strokeLinecap="round" />{len >= 1 && <text x={960} y={532} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={50} fill={red} stroke="#fff" strokeWidth={10} paintOrder="stroke">A GANG!</text>}</Layer>}
		</>
	);
};

// ── the mouth inspection ──
const Inspect: React.FC<{x: number; t: number}> = ({x, t}) => {
	if (t < A(10, 'mouth') || t > A(10, 'Too') - 0.05) return null;
	const s = popIn((t - A(10, 'mouth')) / 0.3);
	return (
		<g transform={`translate(${x},500) scale(${s})`}>
			<path d="M-118 24 L-178 34" stroke={K} strokeWidth={34} strokeLinecap="round" /><path d="M-118 24 L-178 34" stroke="#8A5A3C" strokeWidth={22} strokeLinecap="round" />
			<circle r={128} fill="#E2A46C" stroke={K} strokeWidth={24} /><circle r={128} fill="none" stroke="#F4D35E" strokeWidth={12} />
			<path d="M-88 -38 Q0 -72 88 -38 Q96 62 0 76 Q-96 62 -88 -38 Z" fill="#6B1E1E" stroke={K} strokeWidth={6} />
			<path d="M-76 -36 Q0 -66 76 -36 L72 -2 Q0 -24 -72 -2 Z" fill="#fff" stroke={K} strokeWidth={5} /><path d="M-38 -48 L-36 -12 M0 -52 L0 -14 M38 -48 L36 -12" stroke={K} strokeWidth={4} />
			<ellipse cx={0} cy={50} rx={44} ry={18} fill="#E07A8A" stroke={K} strokeWidth={4} />
			{[[-46, -34, 0], [20, -40, 0.5], [60, -24, 0.9]].map(([a, b, o]) => { const q = Math.abs(Math.sin((t + o) * 4)); return <path key={a} transform={`translate(${a},${b}) scale(${q * 1.3})`} d="M0 -20 L5 -5 L20 0 L5 5 L0 20 L-5 5 L-20 0 L-5 -5 Z" fill="#F4D35E" stroke={K} strokeWidth={3} />; })}
		</g>
	);
};
const Lamp: React.FC<{t: number; front?: boolean}> = ({t, front}) => {
	const a = Math.sin(t * 1.8) * 5;
	return (
		<g transform={`translate(1060,-10) rotate(${a})`}>
			{front ? null : <path d="M-70 210 L70 210 L520 1000 L-520 1000 Z" fill="#FFF0A8" opacity={0.2} />}
			<path d="M0 0 L0 150" stroke={K} strokeWidth={8} /><path d="M-86 208 Q-70 140 0 140 Q70 140 86 208 Z" fill="#4C9A3C" stroke={K} strokeWidth={5} strokeLinejoin="round" /><circle cx={0} cy={212} r={26} fill="#FFF0A8" stroke={K} strokeWidth={5} />
		</g>
	);
};
const SmallTable: React.FC = () => (
	<g><path d="M1100 800 L1100 1070 M1500 800 L1500 1070" stroke={K} strokeWidth={34} /><path d="M1100 800 L1100 1070 M1500 800 L1500 1070" stroke="#8A5A3C" strokeWidth={24} /><rect x={1050} y={766} width={500} height={44} rx={8} fill="#A06B48" stroke={K} strokeWidth={5} />
		<g transform="translate(1420,764)"><path d="M-44 0 L44 0 L38 -14 L-38 -14 Z" fill="#fff" stroke={K} strokeWidth={4} /><path d="M-26 -18 L20 -30" stroke="#FBF6EC" strokeWidth={12} strokeLinecap="round" /><path d="M-26 -18 L20 -30" stroke={K} strokeWidth={2} /><text x={0} y={34} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={22} fill="#F4D35E">EXHIBIT A</text></g>
	</g>
);
const Helmet: React.FC = () => <g stroke={K} strokeWidth={3} strokeLinejoin="round"><path d="M62 60 Q62 2 110 0 Q158 2 158 60 Z" fill="#9AA3B2" /><rect x={52} y={54} width={116} height={13} rx={6} fill="#C3CAD6" /><path d="M168 60 L214 54" strokeWidth={14} strokeLinecap="round" /><path d="M170 60 L212 55" stroke="#8A5A3C" strokeWidth={8} strokeLinecap="round" />{[[86, 30], [110, 22], [134, 30], [98, 42], [122, 42]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={3.5} fill={K} stroke="none" />)}</g>;
const Cheeks: React.FC = () => <g fill="#E2A46C" stroke={K} strokeWidth={3}><path d="M84 104 Q62 104 64 120 Q70 138 92 128" /><path d="M136 104 Q158 104 156 120 Q150 138 128 128" /><circle cx={76} cy={112} r={4} fill="#B5652B" stroke="none" /><circle cx={141} cy={122} r={4} fill="#B5652B" stroke="none" /></g>;
const Sweat: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
	<g>{[-1, 1].map((d) => [0, 1].map((i) => { const p = (t * 1.5 + i / 2 + (d > 0 ? 0.25 : 0)) % 1; return <path key={d + '' + i} transform={`translate(${x + d * (56 + p * 40)},${y - 40 - Math.sin(p * 3.14) * 50 + p * 60})`} d="M0 -14 Q11 4 0 10 Q-11 4 0 -14 Z" fill="#9EC9F0" stroke={K} strokeWidth={3.5} />; }))}</g>
);
const Zs: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => <g>{[0, 1, 2].map((i) => { const p = (t * 0.6 + i / 3) % 1; return <text key={i} x={x - 60 - p * 60} y={y - p * 110} fontFamily="Fredoka" fontWeight={700} fontSize={34 + p * 40} fill="#fff" stroke={K} strokeWidth={8} paintOrder="stroke" opacity={1 - p}>z</text>; })}</g>;
const Hearts: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => <g>{[0, 1, 2, 3].map((i) => { const p = (t * 0.8 + i / 4) % 1; return <path key={i} transform={`translate(${x + (i - 1.5) * 52},${y - p * 120}) scale(${0.6 + p * 0.7})`} opacity={1 - p} d="M0 16 Q-30 -6 -16 -20 Q-6 -26 0 -14 Q6 -26 16 -20 Q30 -6 0 16 Z" fill="#E2574C" stroke={K} strokeWidth={4} />; })}</g>;

const Prints: React.FC<{p: number}> = ({p}) => <g>{Array.from({length: 11}).map((_, i) => p * 12 > i && <g key={i} transform={`translate(${80 + i * 180},${i % 2 ? 985 : 905}) rotate(90)`}><ellipse cx={0} cy={0} rx={22} ry={38} fill="#3E4A7A" /><ellipse cx={0} cy={54} rx={16} ry={14} fill="#3E4A7A" /></g>)}</g>;
const TitleCard: React.FC<{t: number}> = ({t}) => {
	const p = t - TL.titleStart;
	if (p < 0 || t >= TL.titleEnd) return null;
	const out = t > TL.titleEnd - 0.25 ? (t - (TL.titleEnd - 0.25)) / 0.25 : 0, s = popIn((p + 0.1) / 0.35);
	return (
		<AbsoluteFill style={{background: '#2B3563', opacity: 1 - out}}>
			<Layer><Prints p={p / 1.2} /><g transform={`translate(1525,500) scale(${s * 0.88}) rotate(${Math.sin(p * 5) * 4})`}><circle r={290} fill="#F4D35E" /><Meat x={0} y={-10} s={4} rot={24} /><path d="M196 196 L330 330" stroke={K} strokeWidth={84} strokeLinecap="round" /><path d="M206 206 L330 330" stroke="#8A5A3C" strokeWidth={58} strokeLinecap="round" /><circle r={280} fill="none" stroke={K} strokeWidth={56} /><circle r={280} fill="none" stroke="#C3CAD6" strokeWidth={32} /></g></Layer>
			<div style={{position: 'absolute', left: 110, top: 190, transform: `scale(${s})`, transformOrigin: 'left center'}}>
				<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 56, color: '#F4D35E', WebkitTextStroke: `10px ${K}`, paintOrder: 'stroke fill'}}>Family Style Funnies</div>
				<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 196, lineHeight: 0.98, color: '#fff', WebkitTextStroke: `24px ${K}`, paintOrder: 'stroke fill'}}>THE MEAT<br />DETECTIVE</div>
			</div>
		</AbsoluteFill>
	);
};
const EndCard: React.FC<{t: number}> = ({t}) => {
	if (t < TL.endCardStart) return null;
	const p = t - TL.endCardStart;
	return (
		<AbsoluteFill style={{background: '#2B3563', alignItems: 'center', opacity: Math.min(1, p / 0.3)}}>
			<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 110, color: '#fff', marginTop: 90, transform: `scale(${popIn(p / 0.4)})`}}>Family Style Funnies</div>
			<div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 50, color: '#F4D35E', marginTop: 20, transform: `scale(${popIn((p - 0.4) / 0.4)})`}}>Subscribe, and help us find the meat!</div>
			<div style={{position: 'absolute', left: 150, bottom: 0}}><Jean height={460} pose="point" expr="annoyed" look={1} shoes="slippers" /><svg width={230} height={460} viewBox="0 0 200 400" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}><DetectiveHat /><Magnifier x={200} y={92} rot={12} s={0.8} /></svg></div>
			<div style={{position: 'absolute', right: 120, bottom: 0}}><Cee height={500} pose="shrug" expr="sweet" look={-1} /><svg width={295} height={500} viewBox="0 0 260 440" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}><g transform="translate(20,0)"><Cheeks /></g></svg></div>
		</AbsoluteFill>
	);
};

type Fx = {t: number; file: string; vol?: number};
const SFX: Fx[] = [
	{t: 0, file: 'cupboard-close', vol: 0.5}, {t: A(1, 'meat', 1, 'end'), file: 'record-scratch', vol: 0.3}, {t: A(2, 'two'), file: 'pop', vol: 0.4}, {t: TL.titleStart, file: 'whoosh-ding', vol: 0.6},
	{t: A(3, 'counted'), file: 'pop', vol: 0.45}, {t: A(3, 'seven'), file: 'sad-trombone', vol: 0.3}, {t: A(5, 'even'), file: 'pop', vol: 0.45}, {t: A(5, 'faces'), file: 'cupboard-close', vol: 0.35},
	{t: A(6, 'evaporated'), file: 'pot-boil', vol: 0.45}, {t: E(6, 0.1), file: 'record-scratch', vol: 0.35}, {t: A(7, 'not'), file: 'cupboard-close', vol: 0.5}, {t: A(7, 'Follow'), file: 'footsteps', vol: 0.4},
	{t: sceneStart('store'), file: 'gate-creak', vol: 0.5}, {t: sceneStart('store') + 0.55, file: 'cupboard-close', vol: 0.5}, {t: A(9, 'witness'), file: 'pop', vol: 0.45},
	{t: A(10, 'mouth'), file: 'pop', vol: 0.5}, {t: A(10, 'Your', 1), file: 'sparkle', vol: 0.5}, {t: A(10, 'Only'), file: 'pop', vol: 0.45}, {t: A(10, 'flosses', 1, 'end'), file: 'record-scratch', vol: 0.3},
	{t: A(11, 'guilty'), file: 'pop', vol: 0.4}, {t: A(11, 'guilty', 2), file: 'pop', vol: 0.4}, {t: A(12, 'law'), file: 'sparkle', vol: 0.35},
	...P.map((t) => ({t, file: 'cupboard-close', vol: 0.45})), {t: A(14, 'all'), file: 'record-scratch', vol: 0.3}, {t: STRING, file: 'whoosh-ding', vol: 0.45}, {t: E(15, 0.15), file: 'sad-trombone', vol: 0.28},
	{t: A(16, 'phone'), file: 'phone-taps', vol: 0.45}, {t: A(16, 'record'), file: 'pop', vol: 0.45}, {t: A(17, 'signed') - 0.1, file: 'whoosh-ding', vol: 0.35}, {t: A(18) - 0.3, file: 'phone-taps', vol: 0.4},
	{t: FOOT1[0], file: 'footsteps', vol: 0.45}, {t: A(18, 'slippers') - 0.1, file: 'sparkle', vol: 0.45}, {t: A(19, 'slippers'), file: 'pop', vol: 0.4}, {t: A(20, 'face') - 0.05, file: 'closet-burst', vol: 0.35},
	{t: A(21, 'My'), file: 'pop', vol: 0.45}, {t: A(21, 'innocent'), file: 'holy-choir', vol: 0.28}, {t: A(22) - 0.05, file: 'whoosh-ding', vol: 0.45}, {t: A(22, 'vegetables', 1, 'end'), file: 'sad-trombone', vol: 0.35},
	{t: sceneStart('dinner') + 0.25, file: 'pop', vol: 0.4}, {t: A(23, 'looking'), file: 'sparkle', vol: 0.3}, {t: A(24, 'guard'), file: 'pop', vol: 0.45},
	{t: A(25, 'She') - 0.1, file: 'footsteps', vol: 0.45}, {t: A(26, 'Take') - 0.35, file: 'cupboard-open', vol: 0.5}, {t: A(26, 'Jean', 1, 'end'), file: 'record-scratch', vol: 0.3}, {t: A(27), file: 'holy-choir', vol: 0.3},
	...[0.35, 0.52, 0.69, 0.86, 1.03, 1.2, 1.37].map((d) => ({t: BITE + d, file: 'pop', vol: 0.4})),
	{t: A(28, 'finished'), file: 'closet-burst', vol: 0.35}, {t: A(29, 'evaporated'), file: 'pot-boil', vol: 0.4}, {t: A(30, 'thief'), file: 'pop', vol: 0.5}, {t: A(30, 'Jean'), file: 'pop', vol: 0.5}, {t: A(30, 'Cee'), file: 'pop', vol: 0.5},
	{t: TL.endCardStart, file: 'jingle', vol: 0.6},
];
const KITCHENS = ['cold', 'kitchen', 'night', 'last'];

export const Ep09: React.FC = () => {
	const t = useCurrentFrame() / FPS;
	const cast = castAt(TL, ST, t);
	const cam = camAt(TL, ST, t, (who: Who, tt: number) => castAt(TL, ST, tt)[who]?.x ?? 960);
	const place = currentScene(TL, t).place;
	const shakeT = [A(1), A(3, 'seven'), STRING, A(28), A(22)].map((s) => t - s).find((d) => d >= 0 && d < 0.4);
	const shake = shakeT === undefined ? 0 : Math.sin(shakeT * 90) * 10 * (1 - shakeT / 0.4);
	const cx = cast.Cee?.x ?? 0, jx = cast.Jean?.x ?? 0;
	const night = place === 'night', kitchen = KITCHENS.includes(place);
	const chew = (who: Who) => (t > BITE && night ? Math.abs(Math.sin(t * 10 + who.length)) * 0.6 : 0);
	const step = night && t > A(25, 'She') && t < A(26, 'Take') - 0.3 ? -Math.abs(Math.sin(t * 7)) * 12 : 0;
	const actor = (who: Who) => cast[who] && <Actor key={who} who={who} s={cast[who]!} mouth={Math.max(mouthAt(TL, who, t), chew(who))} t={t} floor={960 + (who === 'Jean' ? step : 0)} extra={who === 'Jean' ? {shoes: 'slippers'} : undefined} />;
	const lid = place === 'cold' || place === 'last' ? 1 : place === 'kitchen' ? (t > A(3, 'ten') ? 1 : 0) : night ? clamp((t - A(26, 'Take') + 0.4) / 0.2) : 0;
	const meats = place === 'last' ? 0 : night ? (t > BITE ? Math.max(0, 7 - Math.floor((t - BITE - 0.35) / 0.17)) : 7) : 7;
	const hat = !['night', 'dinner', 'cold'].includes(place) && !(place === 'kitchen' && t < A(3, 'This'));
	const ceeSweat = (t >= A(4) && t < E(7)) || (place === 'store' && t < E(11)) || (t >= A(29) && t < A(30));
	const jeanSweat = t >= A(19) && t < E(22, 0.8);
	return (
		<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
			<AbsoluteFill style={{transform: `translate(${960 + shake}px, 540px) scale(${cam.z}) translate(${-cam.fx}px, ${-(cam.fy ?? 540)}px)`, transformOrigin: '0 0'}}>
				{kitchen && <Kitchen />}
				{night && <NightTint />}
				{place === 'store' && <><StoreRoom /><Layer><Lamp t={t} /></Layer></>}
				{place === 'board' && <><BoardWall /><Board t={t} /></>}
				{place === 'video' && <Home />}
				{place === 'dinner' && <Dining t={t} fireworks={false} />}
				{kitchen && <Layer><MeatPot x={930} y={632} s={0.95} lid={lid} meats={meats} /></Layer>}
				{actor('Cee')}
				{actor('Jean')}
				<Layer>
					{hat && <OnJean x={jx} t={t}><DetectiveHat /></OnJean>}
					{place === 'store' && cast.Jean?.pose === 'point' && t < A(10, 'mouth') && <OnJean x={jx} t={t}><Magnifier x={200} y={92} rot={14} s={0.8} /></OnJean>}
					{place === 'board' && cast.Jean?.pose === 'point' && <OnJean x={jx} t={t}><Magnifier x={200} y={92} rot={14} s={0.8} /></OnJean>}
					{night && <g transform={`translate(0,${step})`}><OnJean x={jx} t={t}><Bonnet />{t > A(26, 'Take') - 0.2 && t < CEE_TAKES && <Meat x={212} y={112} s={0.62} rot={18} />}{t > BITE && <Meat x={112} y={134} s={0.5} rot={-40} bone={t > BITE + 1.2} />}</OnJean></g>}
					{night && <OnCee x={cx} t={t}><Helmet />{t < CEE_TAKES && cast.Cee?.pose !== 'cheer' && <g transform="translate(162,262) rotate(10)"><path d="M0 20 L0 -120" stroke={K} strokeWidth={14} strokeLinecap="round" /><path d="M0 20 L0 -120" stroke="#C99A55" strokeWidth={8} strokeLinecap="round" /><ellipse cx={0} cy={-134} rx={16} ry={24} fill="#C99A55" stroke={K} strokeWidth={3} /></g>}{t >= CEE_TAKES && t <= BITE && <Meat x={216} y={74} s={0.62} rot={14} />}{t > BITE && <Meat x={112} y={158} s={0.55} rot={-30} bone={t > BITE + 1.2} />}</OnCee>}
					{place === 'last' && t < A(30) && <OnCee x={cx} t={t}><Cheeks /></OnCee>}
					{place === 'last' && [[1010, 938, 20], [1090, 952, -60], [1370, 944, 75], [1450, 930, 10], [1530, 952, -35], [940, 956, 90], [1400, 966, -10]].map(([x, y, r]) => <Meat key={x} x={x} y={y - 16} s={0.75} rot={r} bone />)}
					{place === 'store' && <><SmallTable /><Inspect x={cx} t={t} /><Lamp t={t} front /></>}
					{ceeSweat && !(t > A(10, 'mouth') && t < A(10, 'Too')) && <Sweat t={t} x={cx} y={430} />}
					{jeanSweat && <Sweat t={t} x={jx} y={490} />}
					{night && t > A(25, 'She') && <Zs t={t} x={jx} y={400} />}
					{t >= A(27) && night && t < BITE + 0.3 && <Hearts t={t} x={cx} y={330} />}
				</Layer>
				{place === 'dinner' && <><DiningTable /><Layer><Cabbage x={680} y={752} s={0.95} t={t} look={t > A(23, 'looking') ? 0 : 0.6} /><g transform="translate(1260,752)"><ellipse rx={120} ry={22} fill="#fff" stroke={K} strokeWidth={5} /><Meat x={-44} y={-44} s={0.75} rot={-50} /><Meat x={12} y={-58} s={0.8} rot={10} /><Meat x={58} y={-40} s={0.7} rot={60} /></g></Layer></>}
			</AbsoluteFill>
			<FullFootage t={t} />
			<PlaceLabel tl={TL} t={t} names={PLACES} />
			<Cards t={t} />
			<Poll t={t} />
			<Captions tl={TL} t={t} gap={0.2} />
			<TitleCard t={t} />
			<EndCard t={t} />
			{TL.lines.map((l) => (
				<Sequence key={l.n} from={Math.round(l.start * FPS)} durationInFrames={Math.ceil((l.end - l.start) * FPS) + 3}>
					<Audio src={staticFile(`ep09/voice/${l.file}`)} trimBefore={Math.round(l.clip * FPS)} />
				</Sequence>
			))}
			{TL.scenes.map((s, i) => (
				<Sequence key={'amb' + i} from={Math.round(s.start * FPS)} durationInFrames={Math.max(1, Math.round((s.end - s.start) * FPS))}>
					<Audio src={staticFile(`sfx/${KITCHENS.includes(s.place) ? 'kitchen-tone' : 'room-tone'}.mp3`)} volume={0.18} loop />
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
