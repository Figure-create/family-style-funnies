// Channel trailer: "Welcome to Family Style Funnies". Timeless on purpose: no dates, seasons, news or posting days.
import React from 'react';
import {AbsoluteFill, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {loadHouseFonts} from '../../fonts/fonts';
import script from '../../../episodes/trailer-welcome/script.json';
import timings from '../../../episodes/trailer-welcome/timings.json';
import {Audio, Clean, FPS, Who, Staging, Timeline, buildTimeline, at, castAt, mouthAt, camAt, currentScene, Actor, Captions, popIn} from '../../engine/engine';
import {Home} from '../../backgrounds/backgrounds';
import {Meat} from '../../props/props';
import {K, Jean, Cee, Tobi, Ada, Trader, Gateman} from '../../characters/characters';
import {Ep02, TL as TL2} from '../ep02/Ep02';
import {Cupboard, TL as TLC} from '../cupboard/Cupboard';
import {Ep05, TL as TL5} from '../ep05/Ep05';

loadHouseFonts();

const PAUSE: Record<number, number> = {2: 0.3, 9: 0.45, 10: 0.2};
export const TL: Timeline = buildTimeline(script.map((l: any) => ({...l, pause: PAUSE[l.n]})), timings as any, {title: 0, establish: 0, gap: 0.12, endHold: 0.25, endCard: 3.6, trim: true});
export const TRAILER_FRAMES = Math.ceil(TL.duration * FPS);
const A = (line: number, word?: string, occ?: number, edge?: 'start' | 'end', offset?: number) => at(TL, {line, word, occ, edge, offset});
const E = (line: number, offset = 0) => A(line, undefined, undefined, 'end', offset);

const ST: Staging = {
	speakerZoom: 1.15,
	sceneCast: {
		hook: {Jean: {x: 620, pose: 'point', expr: 'angry', look: 1}, Cee: {x: 1200, pose: 'down', expr: 'shocked', look: -1}},
		hello: {Jean: {x: 700, pose: 'down', expr: 'happy', look: 0}, Cee: {x: 1200, pose: 'down', expr: 'happy', look: 0}},
		cast: {}, flash: {},
		sub: {Jean: {x: 620, pose: 'down', expr: 'happy', look: 0}, Cee: {x: 1080, pose: 'down', expr: 'happy', look: 0}, Gateman: {x: 2300, pose: 'down', expr: 'sad', look: -1}},
	},
	beats: {
		1: [{cam: {z: 1.35, fx: 760, fy: 560}, cast: {Jean: {pose: 'point', expr: 'angry'}}}, {at: 'last', cam: 'wide', cast: {Jean: {pose: 'up', expr: 'angry'}}}],
		2: [{cam: {z: 1.8, fx: 1200, fy: 560}, cast: {Cee: {expr: 'shocked', look: 0}}}, {at: 'Which', cam: {z: 1.45, fx: 1190, fy: 640}, cast: {Cee: {expr: 'sweet'}, Jean: {pose: 'crossed', expr: 'angry'}}}],
		3: [{cam: 'wide', cast: {Jean: {pose: 'present', expr: 'happy'}, Cee: {pose: 'cheer', expr: 'happy'}}}],
		4: [{cam: {z: 1.2, fx: 900, fy: 520}, cast: {Cee: {pose: 'point', expr: 'happy', flip: true}, Jean: {expr: 'sweet'}}}, {at: 'always', cast: {Jean: {pose: 'hip', expr: 'smug'}, Cee: {pose: 'shrug', expr: 'tired'}}}],
		5: [{cam: {z: 1.2, fx: 1040, fy: 520}, cast: {Jean: {pose: 'point', expr: 'smug', look: 1}, Cee: {expr: 'happy'}}}, {at: 'always', cast: {Cee: {pose: 'plead', expr: 'sad', look: -1}, Jean: {pose: 'crossed', expr: 'smug'}}}],
		9: [{cam: 'wide', cast: {Jean: {pose: 'present', expr: 'happy'}, Cee: {pose: 'cheer', expr: 'happy'}}}],
		10: [{cam: {z: 1.5, fx: 1080, fy: 560}, cast: {Cee: {pose: 'phone', expr: 'smug', look: 1}, Jean: {expr: 'confused', look: 1}}}, {at: 'Mister', cast: {Jean: {pose: 'up', expr: 'shocked', look: 1}}}, {at: 'Bayo', cam: 'wide', cast: {Gateman: {x: 1500, expr: 'sad'}, Cee: {expr: 'smug', look: 0}}}],
		11: [{cam: 'wide', cast: {Gateman: {x: 1500, expr: 'sad'}, Jean: {pose: 'crossed', expr: 'annoyed', look: 1}, Cee: {pose: 'down', expr: 'shocked', look: 1}}}, {at: 'only', cast: {Cee: {pose: 'plead', expr: 'sad', look: -1}, Jean: {pose: 'point', expr: 'angry'}}}],
	},
};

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

const CastBoard: React.FC<{t: number}> = ({t}) => {
	const s = TL.scenes.find((x) => x.place === 'cast')!;
	if (t < s.start || t >= s.end) return null;
	const cols: [string, string, string, number, number, React.ReactNode][] = [
		['Tobi', 'always hungry', '#8FD3F4', A(6, 'Tobi'), A(6, 'hungry'), <Tobi height={680} pose="cheer" expr="happy" look={0} />],
		['Ada', 'always listening', '#F7B6CE', A(6, 'Ada'), A(6, 'listening'), <Ada height={570} pose="chest" expr="smug" look={-1} />],
		['The Trader', 'always has a price', '#F4D35E', A(7, 'Trader', undefined, 'start', -0.15), A(7, 'price'), <Trader height={690} pose="offer" expr="happy" look={0} />],
		['Mr Bayo', 'always has an opinion', '#A9D8A0', A(7, 'Mister'), A(7, 'opinion'), <Gateman height={730} pose="point" expr="happy" look={0} />],
	];
	return (
		<AbsoluteFill style={{background: '#2C3247'}}>
			{cols.map(([name, line, c, a, b, el], i) => {
				if (t < a - 0.05) return <div key={name} style={{position: 'absolute', left: i * 480, top: 0, width: 480, height: 1080, background: '#3A4260', borderRight: `8px solid ${K}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 300, color: '#4C567A'}}>?</div>;
				const p = popIn((t - a + 0.05) / 0.32);
				return (
					<div key={name} style={{position: 'absolute', left: i * 480, top: 0, width: 480, height: 1080, background: c, borderRight: `8px solid ${K}`, boxSizing: 'border-box', overflow: 'hidden'}}>
						<div style={{position: 'absolute', left: 0, right: 0, bottom: 150, display: 'flex', justifyContent: 'center', transform: `translateY(${(1 - p) * 700 + Math.sin(t * 7 + i) * 5}px)`}}>{el}</div>
						{i === 0 && <svg width={480} height={1080} style={{position: 'absolute', left: 0, top: 0}}><Meat x={375} y={262 + (1 - p) * 700} s={1.3} rot={15} /></svg>}
						<div style={{position: 'absolute', left: 0, right: 0, top: 26, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
							<div style={{...card, fontSize: 62, padding: '0 26px', transform: `scale(${p}) rotate(${i % 2 ? 3 : -3}deg)`}}>{name}</div>
							<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 40, color: K, transform: `scale(${popIn((t - b) / 0.3)})`}}>{line}</div>
						</div>
					</div>
				);
			})}
		</AbsoluteFill>
	);
};

const EndCard: React.FC<{t: number}> = ({t}) => {
	if (t < TL.endCardStart) return null;
	const p = t - TL.endCardStart;
	const row: [React.ReactNode, number][] = [[<Tobi height={430} pose="cheer" expr="happy" />, 0.1], [<Jean height={460} pose="hip" expr="smug" shoes="slippers" />, 0.2], [<Cee height={500} pose="shrug" expr="sweet" />, 0.3], [<Trader height={460} expr="happy" />, 0.4], [<Gateman height={500} pose="salute" expr="happy" />, 0.5], [<Ada height={360} pose="hip" expr="happy" />, 0.6]];
	return (
		<AbsoluteFill style={{background: '#2C3247', alignItems: 'center', opacity: Math.min(1, p / 0.2)}}>
			<div style={{marginTop: 90, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 130, color: '#fff', transform: `scale(${popIn(p / 0.35)})`}}>Family Style Funnies</div>
			<div style={{marginTop: 20, background: '#D8403A', border: `6px solid ${K}`, borderRadius: 24, padding: '8px 60px', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 76, color: '#fff', transform: `scale(${popIn((p - 0.3) / 0.35) * (1 + 0.03 * Math.sin(p * 8))})`}}>SUBSCRIBE</div>
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 20, display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 50}}>{row.map(([el, d], i) => <div key={i} style={{transform: `translateY(${(1 - popIn((p - d) / 0.35)) * 600}px)`}}>{el}</div>)}</div>
		</AbsoluteFill>
	);
};

const CHAOS = A(3, 'cartoon', undefined, 'start', -0.1), CH2 = A(3, 'family', 2), HELLO2 = A(4) - 0.05;
const S1 = TL.scenes.find((s) => s.place === 'flash')!.start, S2 = A(8, 'Big', undefined, 'start', -0.05), S3 = A(8, 'Plenty', undefined, 'start', -0.05), S4 = TL.scenes.find((s) => s.place === 'sub')!.start;
const SFX: {t: number; file: string; vol?: number}[] = [
	{t: E(1, 0.05), file: 'record-scratch', vol: 0.5},
	{t: A(3), file: 'sparkle', vol: 0.6},
	{t: CHAOS, file: 'pop', vol: 0.6}, {t: CH2, file: 'closet-burst', vol: 0.35},
	{t: A(4, 'right'), file: 'whoosh-ding', vol: 0.4}, {t: A(5, 'guilty'), file: 'cupboard-close', vol: 0.8},
	...[A(6, 'Tobi'), A(6, 'Ada'), A(7, 'Trader'), A(7, 'Mister')].map((t) => ({t, file: 'pop', vol: 0.6})),
	{t: A(7, 'price'), file: 'ka-ching', vol: 0.45},
	{t: S1, file: 'cupboard-open', vol: 0.6}, {t: S2, file: 'pop', vol: 0.6}, {t: S3, file: 'pop', vol: 0.6},
	{t: A(9, 'subscribe'), file: 'bank-alert', vol: 0.5},
	{t: A(10, 'Bayo'), file: 'footsteps', vol: 0.35},
	{t: E(11, 0.02), file: 'sad-trombone', vol: 0.45},
	{t: TL.endCardStart + 0.2, file: 'jingle', vol: 0.65},
];

export const Trailer: React.FC = () => {
	const t = useCurrentFrame() / FPS;
	const cast = castAt(TL, ST, t);
	const cam = camAt(TL, ST, t, (who: Who, tt: number) => castAt(TL, ST, tt)[who]?.x ?? 960);
	const place = currentScene(TL, t).place;
	const home = place === 'hook' || place === 'hello' || place === 'sub';
	const shake = t < 0.4 ? Math.sin(t * 90) * 12 * (1 - t / 0.4) : 0;
	return (
		<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
			{home && (
				<AbsoluteFill style={{transform: `translate(${960 + shake}px, 540px) scale(${cam.z}) translate(${-cam.fx}px, ${-(cam.fy ?? 540)}px)`, transformOrigin: '0 0'}}>
					<Home />
					{(['Gateman', 'Cee', 'Jean'] as Who[]).map((who) => cast[who] && <Actor key={who} who={who} s={cast[who]!} mouth={mouthAt(TL, who, t)} t={t} extra={who === 'Jean' ? {shoes: 'slippers'} : undefined} />)}
					<svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
						{place === 'hook' && <Meat x={cast.Cee!.x + 74} y={690} bone rot={14} />}
						{place === 'sub' && <Meat x={cast.Gateman!.x + 78} y={690} bone rot={14} />}
					</svg>
				</AbsoluteFill>
			)}
			<Pop t={t} a={A(3)} b={CHAOS} left={420} top={70} rot={-3}><div style={{...card, background: '#D45A88', color: '#fff', padding: '14px 60px', fontSize: 110}}>Family Style Funnies</div></Pop>
			<Flash comp={Ep05} src={at2(TL5, 12, 'mopping')} from={CHAOS} to={CH2} colors={['#D45A88', '#E37AA2']} rot={-2} />
			<Flash comp={Ep02} src={at2(TL2, 11, 'forty', 0.1)} from={CH2} to={HELLO2} colors={['#3E6FB0', '#4F82C6']} rot={2} />
			<Pop t={t} a={A(4, 'always')} b={E(4, 0.05)} left={130} top={90} rot={-7}><div style={{...card, background: '#4C9A3C', color: '#fff', fontSize: 78, padding: '8px 40px'}}>ALWAYS RIGHT ✓</div></Pop>
			<Pop t={t} a={A(5, 'always')} b={E(5, 0.05)} left={1080} top={60} rot={6}><div style={{...card, background: '#D8403A', color: '#fff', fontSize: 78, padding: '8px 40px'}}>ALWAYS GUILTY</div></Pop>
			<CastBoard t={t} />
			<Flash comp={Cupboard} src={at2(TLC, 3, 'Six')} from={S1} to={S2} colors={['#F4D35E', '#F7C843']} rot={-2} label="Small problems" />
			<Flash comp={Ep02} src={at2(TL2, 22)} from={S2} to={S3} colors={['#D8403A', '#E2574C']} rot={2} label="Big shouting" />
			<Flash comp={Ep05} src={at2(TL5, 23)} from={S3} to={S4} colors={['#4C9A3C', '#5DAE4C']} rot={-1.5} label="Plenty of laughter" />
			<Pop t={t} a={A(9, 'subscribe')} b={E(9, 0.35)} left={1230} top={110} rot={4}><div style={{...card, background: '#D8403A', color: '#fff', fontSize: 92, padding: '10px 50px'}}>SUBSCRIBE</div></Pop>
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
