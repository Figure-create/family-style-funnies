// Episode 2: "Jean Lent Her Husband Two Hundred Thousand Naira And Complained About It Every Day"
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {loadHouseFonts} from '../../fonts/fonts';
import script from '../../../episodes/ep02-naira-loan/script.json';
import timings from '../../../episodes/ep02-naira-loan/timings.json';
import {FPS, Who, Staging, Timeline, buildTimeline, at, castAt, mouthAt, camAt, currentScene, Actor, Captions, PlaceLabel, popIn, HEIGHT} from '../../engine/engine';
import {Home, Market, MarketFront, Shoes, Church, Walk, Electronics, Road} from '../../backgrounds/backgrounds';
import {K} from '../../characters/characters';

loadHouseFonts();

// Extra pauses (seconds) after lines that need a comic beat.
const PAUSE: Record<number, number> = {3: 0.5, 6: 0.5, 9: 0.5, 15: 0.6, 18: 0.7, 20: 0.5, 22: 0.25, 25: 1.4, 27: 0.6};
export const TL: Timeline = buildTimeline(script.map((l: any) => ({...l, pause: PAUSE[l.n]})), timings as any);
export const DURATION_FRAMES = Math.ceil(TL.duration * FPS);

const PLACE_NAMES: Record<string, string> = {home: 'At home', market: 'The market', shoes: 'The shoe shop', church: 'Outside the church', walk: 'Leaving church', electronics: 'The electronics shop', road: 'On the road'};

const ST: Staging = {
	speakerZoom: 1.12,
	sceneCast: {
		home: {Jean: {x: 760, pose: 'phone', expr: 'neutral', look: 1}, Cee: {x: 1180, pose: 'down', expr: 'neutral', look: -1}},
		market: {Cee: {x: 430, pose: 'down', expr: 'neutral', look: 1}, Jean: {x: 820, pose: 'down', expr: 'happy', look: 1}, Trader: {x: 1530, pose: 'down', expr: 'happy', look: -1}},
		shoes: {Jean: {x: 820, pose: 'down', expr: 'happy', look: 1}, Cee: {x: 1260, pose: 'down', expr: 'neutral', look: -1}},
		church: {Jean: {x: 1080, pose: 'down', expr: 'neutral', look: 1}, Cee: {x: 1380, pose: 'down', expr: 'neutral', look: -1}, Gateman: {x: 2300, pose: 'down', expr: 'happy', look: -1}},
		walk: {Jean: {x: 760, pose: 'crossed', expr: 'annoyed', look: 1}, Cee: {x: 1180, pose: 'down', expr: 'sad', look: -1}},
		electronics: {Jean: {x: 760, pose: 'down', expr: 'neutral', look: 1}, Cee: {x: 1200, pose: 'down', expr: 'tired', look: -1}},
		road: {Jean: {x: 780, pose: 'down', expr: 'neutral', look: 1}, Cee: {x: 1180, pose: 'down', expr: 'tired', look: -1}},
	},
	beats: {
		1: [{cast: {Jean: {pose: 'phone'}}}],
		2: [{cast: {Cee: {pose: 'cheer', expr: 'happy'}, Jean: {pose: 'hip', expr: 'smug'}}}],
		3: [{cast: {Jean: {pose: 'point', expr: 'smug'}, Cee: {expr: 'happy'}}}, {at: 'remember', cam: {z: 1.4, fx: 760, fy: 420}}],
		4: [
			{cam: 'wide', cast: {Jean: {pose: 'present', expr: 'happy'}}},
			{at: 'handbag', cam: {z: 1.9, fx: 1420, fy: 700}},
			{at: 'If', cam: {z: 1.25, fx: 820, fy: 500}, cast: {Jean: {pose: 'chest', expr: 'sad'}}},
		],
		5: [{cast: {Cee: {expr: 'annoyed'}}, cam: {z: 1.05, fx: 900, fy: 540}}],
		6: [{cast: {Jean: {pose: 'stop', expr: 'annoyed'}}}],
		7: [{cast: {Trader: {pose: 'offer', expr: 'happy'}}}],
		8: [{cast: {Jean: {pose: 'chest', expr: 'sad'}}}],
		9: [{cast: {Trader: {pose: 'chest', expr: 'sad'}, Jean: {pose: 'chest', expr: 'sad'}}}, {at: 'So', cam: 'wide', cast: {Cee: {pose: 'facepalm', expr: 'tired'}}}],
		10: [{cam: 'wide', cast: {Jean: {pose: 'present', expr: 'happy'}}}, {at: 'If', cast: {Jean: {pose: 'chest', expr: 'sad'}}, cam: {z: 1.2, fx: 820, fy: 520}}],
		11: [{cast: {Cee: {pose: 'shrug', expr: 'annoyed'}}}],
		12: [{cast: {Jean: {pose: 'chest', expr: 'sad'}, Cee: {pose: 'facepalm', expr: 'tired'}}}],
		13: [
			{cam: 'wide', cast: {Jean: {pose: 'point', flip: true, expr: 'happy'}}},
			{at: 'If', cast: {Jean: {pose: 'chest', expr: 'sad', flip: false}}, cam: {z: 1.15, fx: 1080, fy: 520}},
		],
		14: [{cast: {Cee: {pose: 'plead', expr: 'shocked'}}}],
		15: [{cast: {Jean: {pose: 'up', expr: 'sad'}}, cam: {z: 1.3, fx: 1080, fy: 440}}],
		16: [
			{cam: 'wide', cast: {Gateman: {x: 1730}}},
			{at: 'Good', cast: {Gateman: {pose: 'salute'}}},
			{at: 'If', cast: {Gateman: {pose: 'down', expr: 'sad'}, Jean: {pose: 'chest', expr: 'sad'}}, cam: {z: 1.15, fx: 1560, fy: 520}},
		],
		17: [{cast: {Jean: {pose: 'chest', expr: 'happy'}, Gateman: {expr: 'happy'}}}],
		18: [{cast: {Cee: {pose: 'shrug', expr: 'shocked'}}, cam: {z: 1.35, fx: 1380, fy: 460}}],
		19: [{cast: {Cee: {pose: 'plead', expr: 'sad'}}}],
		20: [{cast: {Jean: {pose: 'bag', expr: 'annoyed'}}}, {at: 'money', cam: {z: 1.45, fx: 760, fy: 560}}],
		21: [
			{cam: 'wide', cast: {Jean: {pose: 'point', flip: true}}},
			{at: 'Hmm', cast: {Jean: {pose: 'crossed', expr: 'annoyed', flip: false}}, cam: {z: 1.25, fx: 640, fy: 400}},
			{at: 'If', cast: {Jean: {pose: 'chest', expr: 'sad'}}, cam: {z: 1.12, fx: 760, fy: 520}},
		],
		22: [{cast: {Cee: {pose: 'angry', expr: 'angry'}, Jean: {expr: 'shocked'}}, cam: {z: 1.35, fx: 1200, fy: 470}}, {at: 'Give', cast: {Cee: {pose: 'point'}}}],
		23: [{cast: {Jean: {pose: 'up', expr: 'shocked'}, Cee: {pose: 'phone', expr: 'annoyed'}}}],
		24: [
			{cast: {Cee: {pose: 'phone', expr: 'annoyed'}, Jean: {expr: 'shocked'}}},
			{at: 'Done', cam: 'wide', cast: {Cee: {pose: 'shrug', expr: 'tired'}}},
			{at: 'Please', cast: {Cee: {pose: 'hug', expr: 'annoyed'}}},
		],
		25: [{cast: {Jean: {pose: 'down', expr: 'confused'}, Cee: {expr: 'happy'}}, cam: {z: 1.3, fx: 760, fy: 480}}],
		26: [{cam: 'wide', cast: {Jean: {pose: 'point', flip: true, expr: 'happy'}}}, {at: 'If', cast: {Jean: {pose: 'chest', expr: 'sad', flip: false}}, cam: {z: 1.15, fx: 780, fy: 520}}],
		27: [{cast: {Cee: {pose: 'plead', expr: 'sad'}}, cam: {z: 1.3, fx: 1180, fy: 460}}],
		28: [{cast: {Jean: {pose: 'hip', expr: 'sweet'}, Cee: {expr: 'tired'}}}],
		29: [{cast: {Cee: {pose: 'shrug', expr: 'tired'}, Jean: {expr: 'smug', pose: 'hip'}}}, {at: 'fridge', cam: 'wide'}],
	},
};

// ── timed events ──
const A = (line: number, word?: string, occ?: number, edge?: 'start' | 'end', offset?: number) => at(TL, {line, word, occ, edge, offset});
// every "two hundred thousand naira"
const MENTIONS = TL.lines.flatMap((l) => l.words.map((w, i) => ({l, w, i})).filter(({l, i}) => /naira/i.test(l.words[i].w) && /thousand/i.test(l.words[i - 1]?.w ?? '') && /hundred/i.test(l.words[i - 2]?.w ?? '')).map(({w}) => w.s));
const PAID_AT = A(24, 'Done');

type Fx = {t: number; file: string; vol?: number};
const SFX: Fx[] = [
	{t: 0.2, file: 'pop', vol: 0.6},
	{t: A(1, 'alert'), file: 'bank-alert', vol: 0.8},
	{t: A(2, 'best'), file: 'pop', vol: 0.5},
	...MENTIONS.map((t) => ({t: t + 0.15, file: 'ka-ching', vol: 0.55})),
	{t: A(4, 'handbag'), file: 'pop', vol: 0.5},
	{t: A(5, 'twenty'), file: 'pop', vol: 0.6},
	{t: A(11, 'forty'), file: 'closet-burst', vol: 0.7},
	{t: A(14, 'church'), file: 'holy-choir', vol: 0.6},
	{t: A(16), file: 'gate-creak', vol: 0.6},
	{t: A(18, undefined, undefined, 'end', 0.05), file: 'pop', vol: 0.6},
	{t: A(22, 'Enough'), file: 'record-scratch', vol: 0.8},
	{t: A(24, 'Sending'), file: 'phone-taps', vol: 0.7},
	{t: PAID_AT, file: 'whoosh-ding', vol: 0.8},
	{t: A(25, undefined, undefined, 'end', 0.1), file: 'sad-trombone', vol: 0.7},
	{t: A(26, 'car'), file: 'car-horn', vol: 0.6},
	{t: A(27, 'God'), file: 'holy-choir', vol: 0.35},
	{t: TL.endCardStart, file: 'jingle', vol: 0.7},
];
const AMBIENCE: Record<string, {file: string; vol: number; loop: boolean}> = {
	home: {file: 'room-tone', vol: 0.25, loop: true},
	market: {file: 'market', vol: 0.18, loop: true},
	shoes: {file: 'shop-bell', vol: 0.5, loop: false},
	church: {file: 'church-bells', vol: 0.25, loop: false},
	walk: {file: 'footsteps', vol: 0.35, loop: false},
	electronics: {file: 'fan-whirr', vol: 0.2, loop: true},
	road: {file: 'traffic', vol: 0.18, loop: true},
};

const win = (t: number, a: number, b: number) => t >= a && t < b;

// ── things drawn in the scene (they move with the camera) ──
const WorldOverlays: React.FC<{t: number; cast: any}> = ({t, cast}) => {
	const items: React.ReactNode[] = [];
	const ceeX = cast.Cee?.x ?? 0, jeanX = cast.Jean?.x ?? 0;
	const a1 = A(1, 'alert');
	if (win(t, a1, A(2, undefined, undefined, 'end'))) {
		const s = popIn((t - a1) / 0.35);
		items.push(
			<div key="alert" style={{position: 'absolute', left: ceeX + 40, top: 330, transform: `scale(${s})`, transformOrigin: 'left bottom', width: 330, background: '#fff', border: `5px solid ${K}`, borderRadius: 22, padding: '14px 18px', fontFamily: 'Nunito', fontWeight: 800, boxShadow: '0 8px 0 rgba(0,0,0,.25)'}}>
				<div style={{fontSize: 22, color: '#2E7D4F'}}>BANK ALERT</div>
				<div style={{fontSize: 40, color: K}}>Credit ₦200,000</div>
				<div style={{fontSize: 22, color: '#666'}}>From: Jean (wife)</div>
			</div>,
		);
	}
	const h2 = A(2, 'best');
	if (win(t, h2, h2 + 1.6)) {
		const p = (t - h2) / 1.6;
		items.push(
			<svg key="heart" viewBox="0 0 40 36" width={90} height={81} style={{position: 'absolute', left: ceeX - 45, top: 260 - p * 80, opacity: 1 - p * 0.6, transform: `scale(${popIn(p * 4)})`}}>
				<path d="M20 34 C6 24 0 16 0 10 C0 4 5 0 10 0 C14 0 18 3 20 6 C22 3 26 0 30 0 C35 0 40 4 40 10 C40 16 34 24 20 34 Z" fill="#E3708F" stroke={K} strokeWidth={2.5} />
			</svg>,
		);
	}
	const p5 = A(5, 'twenty');
	if (win(t, p5, A(6, undefined, undefined, 'end', 0.4))) {
		const s = popIn((t - p5) / 0.35);
		const swing = Math.sin((t - p5) * 6) * 6 * Math.max(0, 1 - (t - p5));
		items.push(
			<div key="tag" style={{position: 'absolute', left: 1240, top: 560, transform: `scale(${s}) rotate(${swing - 8}deg)`, transformOrigin: 'top right', background: '#F4D35E', border: `5px solid ${K}`, borderRadius: 14, padding: '8px 22px', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 64, color: K, boxShadow: '0 6px 0 rgba(0,0,0,.25)'}}>
				₦20,000
			</div>,
		);
	}
	const c11 = A(11, 'forty');
	if (win(t, c11, A(11, undefined, undefined, 'end', 0.6))) {
		const s = popIn((t - c11) / 0.4);
		const cs = ['#E2574C', '#7E5FA8', '#F4C430', '#2E7D4F', '#E3708F', '#3E6FB0', '#E8762D'];
		items.push(
			<div key="closet" style={{position: 'absolute', left: ceeX - 640, top: 120, transform: `scale(${s})`, transformOrigin: 'right bottom'}}>
				<svg width={520} height={400} viewBox="0 0 520 400">
					<path d="M60 40 Q60 10 120 10 L420 10 Q480 10 480 60 L480 300 Q480 340 420 340 L140 340 Q80 340 60 300 Z" fill="#fff" stroke={K} strokeWidth={6} />
					<circle cx={490} cy={360} r={16} fill="#fff" stroke={K} strokeWidth={5} />
					<circle cx={512} cy={390} r={9} fill="#fff" stroke={K} strokeWidth={4} />
					<rect x={140} y={50} width={260} height={270} fill="#A8744A" stroke={K} strokeWidth={6} />
					<rect x={70} y={60} width={70} height={250} fill="#C99A55" stroke={K} strokeWidth={5} transform="rotate(-18 140 60)" />
					<rect x={400} y={60} width={70} height={250} fill="#C99A55" stroke={K} strokeWidth={5} transform="rotate(18 400 60)" />
					{Array.from({length: 24}).map((_, i) => (
						<path key={i} transform={`translate(${150 + (i % 5) * 50 + ((i * 7) % 11)},${70 + Math.floor(i / 5) * 50}) rotate(${(i * 37) % 40 - 20})`} d="M0 30 Q2 10 18 8 Q26 18 44 18 Q56 20 58 30 Z" fill={cs[i % cs.length]} stroke={K} strokeWidth={3} />
					))}
					<rect x={200} y={290} width={140} height={54} rx={12} fill="#E2574C" stroke={K} strokeWidth={5} />
					<text x={270} y={330} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={38} fill="#fff">
						40 PAIRS
					</text>
				</svg>
			</div>,
		);
	}
	const g16 = A(16, 'If');
	if (t >= A(22, 'Enough') && t < A(22, undefined, undefined, 'end')) {
		items.push(
			<div key="enough" style={{position: 'absolute', left: ceeX - 260, top: 120, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 120, color: '#E2574C', WebkitTextStroke: `6px ${K}`, transform: `rotate(-6deg) scale(${popIn((t - A(22, 'Enough')) / 0.25)})`}}>
				ENOUGH!
			</div>,
		);
	}
	if (win(t, A(25), A(25, undefined, undefined, 'end', 1.4))) {
		const p = t - A(25);
		items.push(
			<div key="q" style={{position: 'absolute', left: jeanX - 120, top: 230, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 90, color: '#7E5FA8', WebkitTextStroke: `5px ${K}`, display: 'flex', gap: 30}}>
				{['?', '?', '?'].map((q, i) => (
					<span key={i} style={{transform: `translateY(${Math.sin(p * 5 + i) * 12}px) scale(${popIn((p - i * 0.2) / 0.3)})`}}>{q}</span>
				))}
			</div>,
		);
	}
	if (win(t, A(28), A(28, undefined, undefined, 'end', 0.3))) {
		const p = t - A(28);
		items.push(
			<div key="sp" style={{position: 'absolute', left: jeanX - 200, top: 300, width: 400, height: 500}}>
				{[[20, 40], [330, 20], [360, 260], [0, 300], [180, -20]].map(([x, y], i) => (
					<svg key={i} viewBox="0 0 20 20" width={44} height={44} style={{position: 'absolute', left: x, top: y, transform: `scale(${0.6 + 0.4 * Math.abs(Math.sin(p * 3 + i))}) rotate(${p * 40 + i * 20}deg)`}}>
						<path d="M10 0 L13 7 L20 10 L13 13 L10 20 L7 13 L0 10 L7 7 Z" fill="#F4D35E" stroke={K} strokeWidth={1.5} />
					</svg>
				))}
			</div>,
		);
	}
	void g16;
	return <>{items}</>;
};

// ── things drawn on the screen (they do not move with the camera) ──
const Counter: React.FC<{t: number}> = ({t}) => {
	const n = MENTIONS.filter((m) => t >= m + 0.15).length;
	if (n === 0) return null;
	const last = Math.max(...MENTIONS.filter((m) => t >= m + 0.15)) + 0.15;
	const paid = t >= PAID_AT;
	const s = paid ? popIn((t - PAID_AT) / 0.4) : popIn((t - last) / 0.3);
	return (
		<div style={{position: 'absolute', right: 46, top: 46, transform: `scale(${s})`, transformOrigin: 'top right', background: paid ? '#6FCF7A' : '#fff', border: `5px solid ${K}`, borderRadius: 18, padding: '10px 22px', fontFamily: 'Fredoka', fontWeight: 700, color: K, boxShadow: '0 6px 0 rgba(0,0,0,.25)', textAlign: 'center'}}>
			<div style={{fontSize: 26}}>"₦200,000" said</div>
			<div style={{fontSize: 58, lineHeight: 1}}>{paid ? 'PAID BACK!' : `${n} ${n === 1 ? 'time' : 'times'}`}</div>
		</div>
	);
};

const Transfer: React.FC<{t: number}> = ({t}) => {
	if (!win(t, PAID_AT, PAID_AT + 2.6)) return null;
	const p = t - PAID_AT;
	const s = popIn(p / 0.35) * (p > 2.3 ? 1 - (p - 2.3) / 0.3 : 1);
	return (
		<AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
			<div style={{transform: `scale(${s})`, width: 560, background: '#fff', border: `6px solid ${K}`, borderRadius: 40, padding: '34px 30px', textAlign: 'center', fontFamily: 'Nunito', fontWeight: 800, boxShadow: '0 10px 0 rgba(0,0,0,.3)'}}>
				<svg width={120} height={120} viewBox="0 0 120 120">
					<circle cx={60} cy={60} r={54} fill="#6FCF7A" stroke={K} strokeWidth={6} />
					<path d="M34 62 L52 80 L88 42" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
				</svg>
				<div style={{fontSize: 40, color: K, marginTop: 10}}>Transfer successful</div>
				<div style={{fontSize: 72, color: '#2E7D4F', fontFamily: 'Fredoka', fontWeight: 700}}>₦200,000</div>
				<div style={{fontSize: 30, color: '#555'}}>To: Jean (wife)</div>
			</div>
		</AbsoluteFill>
	);
};

const TitleCard: React.FC<{t: number}> = ({t}) => {
	if (t >= TL.titleEnd) return null;
	const out = t > TL.titleEnd - 0.3 ? (t - (TL.titleEnd - 0.3)) / 0.3 : 0;
	return (
		<AbsoluteFill style={{background: '#2C3247', justifyContent: 'center', alignItems: 'center', opacity: 1 - out, gap: 26, padding: 120, textAlign: 'center'}}>
			<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 44, color: '#F4D35E', transform: `scale(${popIn(t / 0.4)})`}}>Family Style Funnies</div>
			<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 92, lineHeight: 1.05, color: '#fff', transform: `scale(${popIn((t - 0.25) / 0.45)})`}}>
				Jean Lent Her Husband ₦200,000
				<br />
				<span style={{fontSize: 62, color: '#F7C98B'}}>…and complained about it every day</span>
			</div>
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

export const Ep02: React.FC = () => {
	const frame = useCurrentFrame();
	const t = frame / FPS;
	const cast = castAt(TL, ST, t);
	const scene = currentScene(TL, t);
	const cam = camAt(TL, ST, t, (who: Who, tt: number) => castAt(TL, ST, tt)[who]?.x ?? 960);
	const shakeT = t - A(22, 'Enough');
	const shake = shakeT >= 0 && shakeT < 0.5 ? Math.sin(shakeT * 90) * 18 * (1 - shakeT / 0.5) : 0;
	const glowT = t - A(14, 'church');
	const glow = scene.place === 'church' && glowT >= 0 && glowT < 2.5 ? Math.min(1, glowT / 0.3) * (glowT > 2 ? 1 - (glowT - 2) / 0.5 : 1) : 0;
	const carT = t - A(26, 'car', 1, 'start', -0.6);
	const carX = scene.place === 'road' && carT >= 0 && carT < 2.6 ? 2000 - carT * 1100 : undefined;
	const BG = {home: Home, market: Market, shoes: Shoes, walk: Walk}[scene.place] as React.FC | undefined;
	const order: Who[] = ['Trader', 'Gateman', 'Cee', 'Jean'];
	return (
		<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
			<AbsoluteFill style={{transform: `translate(${960 + shake}px, 540px) scale(${cam.z}) translate(${-cam.fx}px, ${-(cam.fy ?? 540)}px)`, transformOrigin: '0 0'}}>
				{BG && <BG />}
				{scene.place === 'church' && <Church glow={glow} />}
				{scene.place === 'electronics' && <Electronics frame={frame} />}
				{scene.place === 'road' && <Road carX={carX} />}
				{order.map((who) => cast[who] && <Actor key={who} who={who} s={cast[who]!} mouth={mouthAt(TL, who, t)} t={t} extra={who === 'Jean' && scene.place === 'home' ? {shoes: 'slippers'} : undefined} />)}
				{scene.place === 'market' && <MarketFront />}
				<WorldOverlays t={t} cast={cast} />
			</AbsoluteFill>
			<PlaceLabel tl={TL} t={t} names={PLACE_NAMES} />
			<Counter t={t} />
			<Captions tl={TL} t={t} />
			<Transfer t={t} />
			<TitleCard t={t} />
			<EndCard t={t} />
			{TL.lines.map((l) => (
				<Sequence key={l.n} from={Math.round(l.start * FPS)} durationInFrames={Math.ceil((l.end - l.start) * FPS) + 6}>
					<Audio src={staticFile(`ep02/voice/${l.file}`)} />
				</Sequence>
			))}
			{TL.scenes.map((s, i) => {
				const a = AMBIENCE[s.place];
				return (
					<Sequence key={'amb' + i} from={Math.round(s.start * FPS)} durationInFrames={Math.round((s.end - s.start) * FPS)}>
						<Audio src={staticFile(`sfx/${a.file}.mp3`)} volume={a.vol} loop={a.loop} />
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
void HEIGHT;
