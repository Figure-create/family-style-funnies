// Channel trailer: "Welcome to Family Style Funnies". Timeless on purpose: no dates, seasons, news or posting days.
// Jean and Cee only (owner's rule): no kids, no side characters, not even in the flashback clips.
import React from 'react';
import {AbsoluteFill, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {loadHouseFonts} from '../../fonts/fonts';
import script from '../../../episodes/trailer-welcome/script.json';
import timings from '../../../episodes/trailer-welcome/timings.json';
import {Audio, Clean, FPS, Who, Staging, Timeline, buildTimeline, at, castAt, mouthAt, camAt, currentScene, Actor, Captions, popIn} from '../../engine/engine';
import {Home, Kitchen} from '../../backgrounds/backgrounds';
import {K, Jean, Cee} from '../../characters/characters';
import {Ep02, TL as TL2} from '../ep02/Ep02';
import {Cupboard, TL as TLC} from '../cupboard/Cupboard';
import {Ep06, TL as TL6} from '../ep06/Ep06';

loadHouseFonts();

const PAUSE: Record<number, number> = {2: 0.35, 6: 0.3, 7: 1.1, 8: 1.1, 9: 1.2, 10: 0.3, 11: 0.2};
export const TL: Timeline = buildTimeline(script.map((l: any) => ({...l, pause: PAUSE[l.n]})), timings as any, {title: 0, establish: 0, gap: 0.15, endHold: 0.3, endCard: 4, trim: true});
export const TRAILER_FRAMES = Math.ceil(TL.duration * FPS);
const A = (line: number, word?: string, occ?: number, edge?: 'start' | 'end', offset?: number) => at(TL, {line, word, occ, edge, offset});
const E = (line: number, offset = 0) => A(line, undefined, undefined, 'end', offset);

const ST: Staging = {
	speakerZoom: 1.15,
	sceneCast: {
		hook: {Jean: {x: 1250, pose: 'point', expr: 'angry', look: 1}, Cee: {x: 760, pose: 'down', expr: 'shocked', look: 1}},
		hello: {Jean: {x: 700, pose: 'down', expr: 'happy', look: 0}, Cee: {x: 1200, pose: 'down', expr: 'happy', look: 0}},
		flash: {},
		sub: {Jean: {x: 700, pose: 'down', expr: 'happy', look: 0}, Cee: {x: 1200, pose: 'down', expr: 'happy', look: 0}},
	},
	beats: {
		1: [{cam: {z: 1.35, fx: 1150, fy: 560}, cast: {Jean: {pose: 'point', expr: 'angry'}}}, {at: 'fridge', cam: 'wide', cast: {Jean: {pose: 'up', expr: 'angry', look: -1}}}],
		2: [{cam: {z: 1.7, fx: 760, fy: 540}, cast: {Cee: {pose: 'plead', expr: 'sweet', look: 1}}}, {at: 'helping', cam: {z: 1.4, fx: 900, fy: 560}, cast: {Cee: {pose: 'shrug', expr: 'smug'}, Jean: {pose: 'stop', expr: 'angry', look: -1}}}],
		3: [{cam: 'wide', cast: {Jean: {pose: 'present', expr: 'happy'}, Cee: {pose: 'cheer', expr: 'happy'}}}],
		4: [{cam: {z: 1.15, fx: 1100, fy: 520}, cast: {Cee: {pose: 'point', expr: 'happy'}}}, {at: 'chaos', cast: {Cee: {pose: 'shrug', expr: 'tired'}, Jean: {expr: 'smug'}}}],
		5: [{cam: {z: 1.3, fx: 760, fy: 520}, cast: {Jean: {pose: 'hip', expr: 'smug'}}}, {at: 'always', cast: {Jean: {pose: 'up', expr: 'smug'}}}],
		6: [{cam: {z: 1.3, fx: 1150, fy: 520}, cast: {Cee: {pose: 'facepalm', expr: 'tired', look: -1}}}, {at: 'trouble', cast: {Cee: {pose: 'plead', expr: 'sad'}, Jean: {pose: 'crossed', expr: 'smug', look: 1}}}],
		10: [{cam: 'wide', cast: {Cee: {pose: 'cheer', expr: 'happy'}, Jean: {pose: 'present', expr: 'happy'}}}],
		11: [{cam: {z: 1.35, fx: 780, fy: 540}, cast: {Jean: {pose: 'crossed', expr: 'confused', look: 1}, Cee: {pose: 'down', expr: 'sweet', look: -1}}}],
		12: [{cam: {z: 1.6, fx: 1160, fy: 520}, cast: {Cee: {pose: 'hug', expr: 'smug', look: 0}}}, {at: 'freezer', cam: 'wide', cast: {Jean: {pose: 'stop', expr: 'shocked'}}}, {at: 'hot', cast: {Jean: {pose: 'point', expr: 'angry'}, Cee: {pose: 'shrug', expr: 'sweet'}}}],
	},
};

// The TV remote: in the hook it sits in the open fridge.
const Remote: React.FC<{x: number; y: number; rot?: number; frost?: boolean}> = ({x, y, rot = 0, frost}) => (
	<g transform={`translate(${x},${y}) rotate(${rot})`}>
		<rect x={-26} y={-80} width={52} height={160} rx={18} fill="#2C3247" stroke={K} strokeWidth={5} />
		<circle cx={0} cy={-52} r={10} fill="#E2574C" stroke={K} strokeWidth={3} />
		{[0, 1, 2].map((r) => [-12, 12].map((c) => <circle key={r + '' + c} cx={c} cy={-18 + r * 26} r={7} fill="#9AA3B2" />))}
		{frost && <path d="M-26 -60 L26 -60 M-26 0 L26 0" stroke="#DCEBFA" strokeWidth={6} />}
	</g>
);

const card: React.CSSProperties = {background: '#FFFDF4', border: `6px solid ${K}`, boxShadow: '0 10px 0 rgba(0,0,0,.28)', fontFamily: 'Fredoka', fontWeight: 700, color: K, borderRadius: 20};
const Pop: React.FC<{t: number; a: number; b: number; left: number; top: number; rot?: number; children: React.ReactNode}> = ({t, a, b, left, top, rot = 0, children}) => {
	if (t < a - 0.05 || t > b) return null;
	const s = popIn((t - a + 0.05) / 0.3) * (t > b - 0.15 ? Math.max(0, (b - t) / 0.15) : 1);
	return <div style={{position: 'absolute', left, top, transform: `scale(${s}) rotate(${rot}deg)`}}>{children}</div>;
};

const Rays: React.FC<{a: string; b: string; spin?: number}> = ({a, b, spin = 0}) => (
	<svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
		<rect width={1920} height={1080} fill={a} />
		<g transform={`rotate(${spin} 960 540)`}>{Array.from({length: 12}).map((_, i) => { const p = (i / 12) * Math.PI * 2, q = ((i + 0.5) / 12) * Math.PI * 2; return <path key={i} d={`M960 540 L${960 + Math.cos(p) * 1600} ${540 + Math.sin(p) * 1600} L${960 + Math.cos(q) * 1600} ${540 + Math.sin(q) * 1600} Z`} fill={b} />; })}</g>
	</svg>
);

// A moment from an earlier episode, shown as a tilted photo: starts `src` seconds into that episode.
const Flash: React.FC<{comp: React.FC; src: number; from: number; to: number; colors: [string, string]; rot: number; label?: string}> = ({comp: C, src, from, to, colors, rot, label}) => (
	<Sequence from={Math.round(from * FPS)} durationInFrames={Math.round(to * FPS) - Math.round(from * FPS)}>
		<FlashFrame colors={colors} rot={rot} label={label}>
			<Clean.Provider value={true}>
				<Sequence from={-Math.round(src * FPS)}><C /></Sequence>
			</Clean.Provider>
		</FlashFrame>
	</Sequence>
);
const FlashFrame: React.FC<{colors: [string, string]; rot: number; label?: string; children: React.ReactNode}> = ({colors, rot, label, children}) => {
	const p = useCurrentFrame() / FPS;
	return (
		<AbsoluteFill>
			<Rays a={colors[0]} b={colors[1]} spin={p * 12} />
			<div style={{position: 'absolute', left: 240, top: 60, width: 1440, height: 810, border: `16px solid #fff`, outline: `6px solid ${K}`, boxSizing: 'content-box', marginLeft: -16, transform: `scale(${popIn(p / 0.25 + 0.3)}) rotate(${rot}deg)`, overflow: 'hidden'}}>
				<div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(0.75)', transformOrigin: '0 0'}}>{children}</div>
			</div>
			{label && <div style={{position: 'absolute', left: 140, top: 70, ...card, background: '#F4D35E', fontSize: 76, padding: '4px 36px', transform: `rotate(-6deg) scale(${popIn((p - 0.1) / 0.25)})`}}>{label}</div>}
		</AbsoluteFill>
	);
};

const at2 = (tl: Timeline, line: number, word?: string, offset = 0) => at(tl, {line, word, offset});

const EndCard: React.FC<{t: number}> = ({t}) => {
	if (t < TL.endCardStart) return null;
	const p = t - TL.endCardStart;
	return (
		<AbsoluteFill style={{background: '#2C3247', alignItems: 'center', opacity: Math.min(1, p / 0.2)}}>
			<div style={{marginTop: 90, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 130, color: '#fff', transform: `scale(${popIn(p / 0.35)})`}}>Family Style Funnies</div>
			<div style={{marginTop: 20, background: '#D8403A', border: `6px solid ${K}`, borderRadius: 24, padding: '8px 60px', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 76, color: '#fff', transform: `scale(${popIn((p - 0.3) / 0.35) * (1 + 0.03 * Math.sin(p * 8))})`}}>SUBSCRIBE</div>
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 160}}>
				<div style={{transform: `translateY(${(1 - popIn((p - 0.15) / 0.35)) * 600}px)`}}><Jean height={520} pose="hip" expr="smug" shoes="slippers" look={1} /></div>
				<div style={{transform: `translateY(${(1 - popIn((p - 0.3) / 0.35)) * 600}px)`}}><Cee height={570} pose="shrug" expr="sweet" look={-1} /></div>
			</div>
		</AbsoluteFill>
	);
};

const F = TL.scenes.find((s) => s.place === 'flash')!;
const S1 = F.start, S2 = A(8) - 0.15, S3 = A(9) - 0.15, S4 = TL.scenes.find((s) => s.place === 'sub')!.start;
const SFX: {t: number; file: string; vol?: number}[] = [
	{t: 0.05, file: 'fridge-open', vol: 0.5},
	{t: A(1, 'fridge'), file: 'record-scratch', vol: 0.5},
	{t: A(3), file: 'sparkle', vol: 0.6},
	{t: A(3, 'Family'), file: 'pop', vol: 0.6},
	{t: A(4, 'married'), file: 'pop', vol: 0.5}, {t: A(4, 'chaos'), file: 'closet-burst', vol: 0.35},
	{t: A(5, 'right'), file: 'whoosh-ding', vol: 0.4}, {t: A(6, 'trouble'), file: 'sad-trombone', vol: 0.4},
	{t: S1, file: 'cupboard-open', vol: 0.6}, {t: S2, file: 'pop', vol: 0.6}, {t: S3, file: 'pot-boil', vol: 0.5},
	{t: A(10, 'subscribe'), file: 'bank-alert', vol: 0.5},
	{t: A(12, 'freezer'), file: 'fridge-open', vol: 0.5},
	{t: E(12, 0.02), file: 'sad-trombone', vol: 0.45},
	{t: TL.endCardStart + 0.2, file: 'jingle', vol: 0.65},
];

export const Trailer: React.FC = () => {
	const t = useCurrentFrame() / FPS;
	const cast = castAt(TL, ST, t);
	const cam = camAt(TL, ST, t, (who: Who, tt: number) => castAt(TL, ST, tt)[who]?.x ?? 960);
	const place = currentScene(TL, t).place;
	const shake = t < 0.4 ? Math.sin(t * 90) * 12 * (1 - t / 0.4) : 0;
	const scene = place !== 'flash';
	return (
		<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
			{scene && (
				<AbsoluteFill style={{transform: `translate(${960 + shake}px, 540px) scale(${cam.z}) translate(${-cam.fx}px, ${-(cam.fy ?? 540)}px)`, transformOrigin: '0 0'}}>
					{place === 'hook' ? <Kitchen fridge={1} /> : <Home />}
					{place === 'hook' && <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><Remote x={1780} y={520} rot={-80} frost /></svg>}
					{(['Cee', 'Jean'] as Who[]).map((who) => cast[who] && <Actor key={who} who={who} s={cast[who]!} mouth={mouthAt(TL, who, t)} t={t} extra={who === 'Jean' ? {shoes: 'slippers'} : undefined} />)}
				</AbsoluteFill>
			)}
			<Pop t={t} a={A(3, 'Family')} b={E(3, 0.2)} left={420} top={70} rot={-3}><div style={{...card, background: '#D45A88', color: '#fff', padding: '14px 60px', fontSize: 110}}>Family Style Funnies</div></Pop>
			<Pop t={t} a={A(4, 'married')} b={E(4, 0.2)} left={110} top={80} rot={-4}><div style={{...card, padding: '14px 40px', fontSize: 64, lineHeight: 1.2}}>married life<br /><span style={{color: '#E2574C'}}>+ everyday chaos</span></div></Pop>
			<Pop t={t} a={A(5, 'always')} b={E(5, 0.1)} left={1000} top={90} rot={6}><div style={{...card, background: '#9B85BD', color: '#fff', fontSize: 78, padding: '8px 40px', whiteSpace: 'nowrap'}}>JEAN: ALWAYS RIGHT ✓</div></Pop>
			<Pop t={t} a={A(6, 'always')} b={E(6, 0.1)} left={110} top={90} rot={-6}><div style={{...card, background: '#3F8A33', color: '#fff', fontSize: 78, padding: '8px 40px'}}>CEE: ALWAYS IN TROUBLE</div></Pop>
			<Flash comp={Ep02} src={at2(TL2, 12, 'Forty', -0.2)} from={S1} to={S2} colors={['#3E6FB0', '#4F82C6']} rot={-2} label="Loans" />
			<Flash comp={Cupboard} src={at2(TLC, 3, 'Six', -0.3)} from={S2} to={S3} colors={['#F4D35E', '#F7C843']} rot={2} label="Cupboards" />
			<Flash comp={Ep06} src={at2(TL6, 10, 'climbing', -0.4)} from={S3} to={S4} colors={['#4C9A3C', '#5DAE4C']} rot={-1.5} label="Rice" />
			<Pop t={t} a={A(10, 'subscribe')} b={E(10, 0.35)} left={1230} top={110} rot={4}><div style={{...card, background: '#D8403A', color: '#fff', fontSize: 92, padding: '10px 50px'}}>SUBSCRIBE</div></Pop>
			<Pop t={t} a={A(12, 'freezer')} b={E(12, 0.3)} left={160} top={90} rot={-4}><div style={{...card, background: '#DCEBFA', padding: '14px 36px', display: 'flex', alignItems: 'center', gap: 20, fontSize: 60}}><svg width={70} height={170} viewBox="-35 -85 70 170"><Remote x={0} y={0} frost /></svg>FREEZER: -18°</div></Pop>
			<Captions tl={TL} t={t} gap={0.1} />
			<EndCard t={t} />
			{TL.lines.map((l) => (
				<Sequence key={l.n} from={Math.round(l.start * FPS)} durationInFrames={Math.ceil((l.end - l.start) * FPS) + 3}>
					<Audio src={staticFile(`trailer/voice/${l.file}`)} trimBefore={Math.round(l.clip * FPS)} />
				</Sequence>
			))}
			<Audio src={staticFile('sfx/room-tone.mp3')} volume={0.15} loop />
			{SFX.map((f, i) => (
				<Sequence key={'fx' + i} from={Math.max(0, Math.round(f.t * FPS))}>
					<Audio src={staticFile(`sfx/${f.file}.mp3`)} volume={f.vol ?? 0.6} />
				</Sequence>
			))}
		</AbsoluteFill>
	);
};
