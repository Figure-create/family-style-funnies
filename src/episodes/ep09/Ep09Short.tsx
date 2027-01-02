// Short for episode 9: "Night Jean" — Morning Jean asked for a padlock on the fridge. Night Jean disagrees. Vertical 1080×1920.
import React from 'react';
import {AbsoluteFill, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {loadHouseFonts} from '../../fonts/fonts';
import script from '../../../episodes/ep09-the-meat-detective/short/script.json';
import timings from '../../../episodes/ep09-the-meat-detective/short/timings.json';
import {Audio, FPS, Who, Staging, Timeline, VSCALE, buildTimeline, at, castAt, mouthAt, currentScene, Actor, Captions, popIn} from '../../engine/engine';
import {Kitchen, NightTint} from '../../backgrounds/backgrounds';
import {K} from '../../characters/characters';
import {OnJean, OnCee, Bonnet} from '../../props/props';

loadHouseFonts();
const PAUSE: Record<number, number> = {1: 0.25, 2: 0.3, 3: 0.55, 4: 0.5, 5: 0.7, 6: 3.0, 7: 0.9};
export const TLS: Timeline = buildTimeline(script.map((l: any) => ({...l, pause: PAUSE[l.n], establish: l.n === 7 ? 0.35 : 0.05})), timings as any, {title: 0, establish: 0.05, gap: 0.25, endHold: 0, endCard: 0, trim: true});
export const EP09S_FRAMES = Math.ceil(TLS.duration * FPS);
const A = (line: number, word?: string, occ?: number, edge?: 'start' | 'end', offset?: number) => at(TLS, {line, word, occ, edge, offset});
const E = (line: number, o = 0) => A(line, undefined, undefined, 'end', o);
const MORNING = TLS.scenes[1].start, FEAST = E(6, 0.5), NIGHTJ = A(3, 'Night') - 0.25;

const ST: Staging = {
	sceneCast: {
		fridge: {Jean: {x: 1480, pose: 'down', expr: 'annoyed', look: -1}, Cee: {x: 1200, pose: 'down', expr: 'neutral', look: 1}},
		morning: {Jean: {x: 1470, pose: 'up', expr: 'angry', look: -1}, Cee: {x: 1210, pose: 'down', expr: 'shocked', look: 1}},
	},
	beats: {
		1: [{cast: {Jean: {pose: 'up', expr: 'angry'}}}, {at: 'padlock', cast: {Jean: {pose: 'point', expr: 'shocked', look: 1}}}, {at: 'fridge', cast: {Jean: {pose: 'point', expr: 'angry', look: -1}}}],
		2: [{cast: {Cee: {pose: 'cheer', expr: 'happy'}}}, {at: 'You', occ: 2, cast: {Cee: {pose: 'point', expr: 'smug'}}}, {at: 'eat', cast: {Cee: {pose: 'shrug', expr: 'sweet'}}}],
		3: [{cast: {Jean: {pose: 'crossed', expr: 'annoyed', look: 0}}}, {at: 'You', cast: {Jean: {pose: 'hip', expr: 'angry', look: 0}, Cee: {expr: 'shocked'}}}],
		4: [{cast: {Cee: {pose: 'plead', expr: 'shocked'}, Jean: {expr: 'angry'}}}, {at: 'say', cast: {Cee: {pose: 'shrug', expr: 'confused'}, Jean: {expr: 'shocked'}}}],
		5: [{cast: {Jean: {x: 1420, pose: 'chest', expr: 'sweet'}, Cee: {expr: 'confused'}}}, {at: 'sharing', cast: {Jean: {pose: 'present', expr: 'sweet'}}}, {at: 'cake', cast: {Cee: {expr: 'shocked'}}}],
		6: [{cast: {Cee: {pose: 'plead', expr: 'smug', look: 0}, Jean: {expr: 'sweet'}}}, {at: 'left', cast: {Cee: {pose: 'plead', expr: 'happy'}}}, {at: FEAST - A(6), cast: {Cee: {x: 1230, pose: 'plead', expr: 'happy'}, Jean: {x: 1450, pose: 'chest', expr: 'happy'}}}],
		7: [{cast: {Jean: {pose: 'up', expr: 'angry'}}}, {at: 'padlock', cast: {Jean: {pose: 'point', expr: 'angry', look: 1}, Cee: {look: 0}}}, {at: 'fridge', cast: {Jean: {pose: 'point', expr: 'angry', look: -1}, Cee: {pose: 'shrug', expr: 'sweet'}}}],
	},
};
// camera: [time, zoom, x, y, cut?]
const CAM: [number, number, number, number, boolean?][] = [
	[0, 1.0, 1540, 540], [A(1, 'padlock') - 0.1, 1.7, 1690, 600], [A(1, 'fridge'), 1.0, 1550, 540],
	[A(2), 1.12, 1240, 520, true], [A(2, 'eat'), 1.3, 1210, 510], [A(3), 1.15, 1480, 520, true], [NIGHTJ, 1.5, 1480, 500],
	[A(4), 1.0, 1330, 540, true], [A(4, 'say'), 1.35, 1210, 510], [A(5), 1.05, 1330, 540, true], [A(6), 1.35, 1220, 510, true], [A(6, 'left') - 0.1, 2.0, 1200, 850],
	[FEAST - 0.1, 1.0, 1380, 540, true], [MORNING, 1.25, 1480, 520, true], [A(7, 'padlock') - 0.1, 1.0, 1580, 540], [A(7, 'fridge'), 1.0, 1350, 540],
];
const ease = (p: number) => (p <= 0 ? 0 : p >= 1 ? 1 : p * p * (3 - 2 * p));
const camera = (t: number) => {
	let i = 0;
	CAM.forEach((c, k) => { if (c[0] <= t) i = k; });
	const c = CAM[i], q = i && !c[4] ? CAM[i - 1] : c, p = ease((t - c[0]) / 0.35);
	const m = (a: number, b: number) => a + (b - a) * p, z = m(q[1], c[1]), hw = 540 / VSCALE / z;
	return {z, x: Math.min(1920 - hw, Math.max(hw, m(q[2], c[2]))), y: Math.min(1080 - 540 / z, Math.max(540 / z, m(q[3], c[3])))};
};
const Layer: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>;
const Padlock: React.FC<{x: number; y: number; s?: number; open?: boolean}> = ({x, y, s = 1, open}) => (
	<g transform={`translate(${x},${y}) scale(${s})`}><path d={open ? 'M-22 -30 L-22 -56 Q-22 -86 6 -86 Q34 -86 34 -60' : 'M-22 -24 L-22 -50 Q-22 -76 0 -76 Q22 -76 22 -50 L22 -24'} fill="none" stroke={K} strokeWidth={20} strokeLinecap="round" /><path d={open ? 'M-22 -30 L-22 -56 Q-22 -86 6 -86 Q34 -86 34 -60' : 'M-22 -24 L-22 -50 Q-22 -76 0 -76 Q22 -76 22 -50 L22 -24'} fill="none" stroke="#C3CAD6" strokeWidth={10} strokeLinecap="round" /><rect x={-40} y={-32} width={80} height={66} rx={10} fill="#F4C430" stroke={K} strokeWidth={6} /><circle cy={-4} r={9} fill={K} /><path d="M0 0 L0 18" stroke={K} strokeWidth={8} strokeLinecap="round" /></g>
);
const Chain: React.FC = () => <g>{[[1580, 440, 1840, 700], [1840, 440, 1580, 700]].map(([a, b, c, d], k) => Array.from({length: 11}).map((_, i) => <ellipse key={k + '-' + i} transform={`translate(${a + ((c - a) * i) / 10},${b + ((d - b) * i) / 10}) rotate(${k ? 135 : 45})`} rx={22} ry={i % 2 ? 6 : 12} fill="none" stroke={K} strokeWidth={13} />))}{[[1580, 440, 1840, 700], [1840, 440, 1580, 700]].map(([a, b, c, d], k) => Array.from({length: 11}).map((_, i) => <ellipse key={k + '-' + i} transform={`translate(${a + ((c - a) * i) / 10},${b + ((d - b) * i) / 10}) rotate(${k ? 135 : 45})`} rx={22} ry={i % 2 ? 6 : 12} fill="none" stroke="#9AA3B2" strokeWidth={6} />))}</g>;
export const Cake: React.FC<{x: number; y: number; s?: number; left?: number}> = ({x, y, s = 1, left = 1}) => (
	<g transform={`translate(${x},${y}) scale(${s})`}><ellipse rx={130} ry={20} fill="#fff" stroke={K} strokeWidth={6} />{left > 0.02 && <g transform={`translate(${-96 * (1 - left)},0)`}><rect x={-96 * left} y={-104} width={192 * left} height={100} rx={10} fill="#8A4B2E" stroke={K} strokeWidth={6} />{left > 0.3 && <><path d={`M${-96 * left} -62 L${96 * left} -62`} stroke="#FBF6EC" strokeWidth={12} /><path d={`M${-96 * left} -100 L${96 * left} -100`} stroke="#F7A3C2" strokeWidth={22} strokeLinecap="round" /><circle cx={0} cy={-122} r={16} fill="#E2574C" stroke={K} strokeWidth={5} /></>}</g>}{left <= 0.02 && [[-50, -6], [-10, 2], [44, -4], [70, 4]].map(([a, b]) => <circle key={a} cx={a} cy={b} r={6} fill="#8A4B2E" stroke={K} strokeWidth={2} />)}</g>
);
const Cream: React.FC<{cx: number; cy: number}> = ({cx, cy}) => <g stroke={K} strokeWidth={2}>{[[-19, 0, 7], [17, -3, 6], [-9, 13, 6], [11, 12, 7], [-24, -14, 5]].map(([a, b, r], i) => <circle key={i} cx={cx + a} cy={cy + b} r={r} fill={i % 2 ? '#F7A3C2' : '#8A4B2E'} />)}</g>;
const Key: React.FC<{t: number}> = ({t}) => { const p = popIn((t - A(6, 'shoe')) / 0.3); return p <= 0 ? null : <g transform={`translate(1165,${900 - p * 46 + Math.sin(t * 6) * 4}) scale(${p * 1.1}) rotate(-20)`}><circle r={20} fill="none" stroke={K} strokeWidth={17} /><path d="M0 20 L0 72 M0 52 L18 52 M0 70 L18 70" stroke={K} strokeWidth={17} strokeLinecap="round" /><circle r={20} fill="none" stroke="#F4D35E" strokeWidth={9} /><path d="M0 20 L0 72 M0 52 L18 52 M0 70 L18 70" stroke="#F4D35E" strokeWidth={9} strokeLinecap="round" /></g>; };
const Tag: React.FC<{t: number; a: number; b: number; top: number; bg: string; rot?: number; size?: number; children: React.ReactNode}> = ({t, a, b, top, bg, rot = -3, size = 84, children}) => t < a || t > b ? null : <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center'}}><div style={{transform: `scale(${popIn((t - a) / 0.3)}) rotate(${rot}deg)`, background: bg, color: '#fff', border: `8px solid ${K}`, borderRadius: 26, padding: '8px 44px 14px', fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, WebkitTextStroke: `12px ${K}`, paintOrder: 'stroke fill', whiteSpace: 'nowrap', boxShadow: '0 10px 0 rgba(0,0,0,.3)'}}>{children}</div></div>;

const SFX: [number, string, number][] = [
	[0, 'cupboard-close', 0.5], [A(1, 'padlock') - 0.1, 'whoosh-ding', 0.35], [A(2, 'night'), 'pop', 0.4], [A(3, 'Morning'), 'sparkle', 0.4], [NIGHTJ, 'closet-burst', 0.4],
	[A(4, 'say'), 'record-scratch', 0.3], [A(5, 'cake'), 'holy-choir', 0.35], [A(6, 'shoe'), 'whoosh-ding', 0.45], [FEAST - 0.15, 'cupboard-open', 0.5], [FEAST, 'fridge-open', 0.5],
	...[0.5, 0.9, 1.3, 1.7, 2.0].map((d) => [FEAST + d, 'pop', 0.4] as [number, string, number]), [MORNING, 'record-scratch', 0.35], [A(7, 'fridge', 1, 'end'), 'sad-trombone', 0.4],
];
export const Ep09Short: React.FC = () => {
	const t = useCurrentFrame() / FPS, cast = castAt(TLS, ST, t), c = camera(t);
	const night = currentScene(TLS, t).place === 'fridge', feast = night && t >= FEAST - 0.1;
	const jx = cast.Jean!.x, cx = cast.Cee!.x, left = Math.max(0, 1 - Math.max(0, t - FEAST - 0.3) / 1.8);
	const chew = (w: Who) => (feast && t > FEAST + 0.3 ? Math.abs(Math.sin(t * 11 + w.length)) * 0.8 : 0);
	const evil = t >= NIGHTJ && t < A(4);
	const actor = (who: Who) => <Actor who={who} s={cast[who]!} mouth={Math.max(mouthAt(TLS, who, t), chew(who))} t={t} extra={who === 'Jean' ? {shoes: 'slippers'} : undefined} />;
	const open = feast || !night ? 1 : 0, shake = evil && t - NIGHTJ < 0.4 ? Math.sin(t * 90) * 12 : 0;
	return (
		<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
			<div style={{position: 'absolute', width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${540 + shake}px,960px) scale(${VSCALE * c.z}) translate(${-c.x}px,${-c.y}px)`}}>
				<Kitchen fridge={open * 0.93} />
				{night && <NightTint />}
				{feast && <Layer><path d="M1580 330 L1840 330 L1840 886 L1580 886 L1040 1080 L1040 200 Z" fill="#FFF6C8" opacity={0.35} /></Layer>}
				{evil && <Layer><rect width={1920} height={1080} fill="#5A1020" opacity={0.6} /></Layer>}
				{!open && <Layer><Chain /><Padlock x={1710} y={590} s={1.5} /></Layer>}
				{!night && <Layer><Cake x={1710} y={752} s={0.7} left={0} /><Padlock x={1620} y={868} s={0.8} open /></Layer>}
				{actor('Cee')}{actor('Jean')}
				<Layer>
					<OnJean x={jx} t={t}><Bonnet />{evil && <path d="M80 88 L95 92 M120 88 L105 92" stroke="#FF3B30" strokeWidth={6} strokeLinecap="round" />}{(!night || (feast && t > FEAST + 0.9)) && <Cream cx={100} cy={108} />}</OnJean>
					{(!night || (feast && t > FEAST + 0.9)) && <OnCee x={cx} t={t}><Cream cx={110} cy={115} /></OnCee>}
					{night && !feast && <Key t={t} />}
					{feast && <Cake x={1342} y={690} s={0.9} left={left} />}
				</Layer>
			</div>
			<Tag t={t} a={-1} b={2.2} top={250} bg="#D8403A" size={104}>FRIDGE ARREST</Tag>
			<Tag t={t} a={A(3, 'Morning')} b={NIGHTJ} top={280} bg="#3E8FC4">MORNING JEAN ☀️</Tag>
			<Tag t={t} a={NIGHTJ} b={E(3, 0.4)} top={280} bg="#7A1F3A" rot={3}>NIGHT JEAN 🌙</Tag>
			{t >= A(5, 'cake') - 0.05 && t < A(6) && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}><g transform={`translate(540,430) scale(${popIn((t - A(5, 'cake') + 0.05) / 0.3)})`}><ellipse rx={300} ry={190} fill="#fff" stroke={K} strokeWidth={9} /><circle cx={-130} cy={215} r={30} fill="#fff" stroke={K} strokeWidth={8} /><circle cx={-170} cy={275} r={17} fill="#fff" stroke={K} strokeWidth={8} /><Cake x={0} y={90} s={1.35} /></g></svg>}
			<Tag t={t} a={MORNING} b={TLS.duration + 1} top={280} bg="#3E8FC4">MORNING JEAN ☀️</Tag>
			<Captions tl={TLS} t={t} bottom={430} maxW={960} gap={0.2} />
			{TLS.lines.map((l) => <Sequence key={l.n} from={Math.round(l.start * FPS)} durationInFrames={Math.ceil((l.end - l.start) * FPS) + 3}><Audio src={staticFile(`ep09s/voice/${l.file}`)} trimBefore={Math.round(l.clip * FPS)} /></Sequence>)}
			<Audio src={staticFile('sfx/kitchen-tone.mp3')} volume={0.18} loop />
			{SFX.map(([s, f, v], i) => <Sequence key={i} from={Math.max(0, Math.round(s * FPS))}><Audio src={staticFile(`sfx/${f}.mp3`)} volume={v} /></Sequence>)}
		</AbsoluteFill>
	);
};
