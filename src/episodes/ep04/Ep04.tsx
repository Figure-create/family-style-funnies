// Episode 4: "Championship Man" — Cee supports Man United (bottom of the table); Jean won't stop teasing him.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {loadHouseFonts} from '../../fonts/fonts';
import script from '../../../episodes/ep04-championship-man/script.json';
import timings from '../../../episodes/ep04-championship-man/timings.json';
import {FPS, Who, Staging, Timeline, buildTimeline, at, castAt, mouthAt, camAt, currentScene, Actor, Captions, PlaceLabel, popIn} from '../../engine/engine';
import {Home} from '../../backgrounds/backgrounds';
import {K} from '../../characters/characters';

loadHouseFonts();

const PAUSE: Record<number, number> = {4: 0.2, 5: 0.6, 6: 0.5, 9: 0.6, 16: 0.7, 23: 0.8, 24: 0.4, 25: 0.4};
export const TL: Timeline = buildTimeline(script.map((l: any) => ({...l, pause: PAUSE[l.n]})), timings as any, {title: 3, establish: 1.4, gap: 0.3, endHold: 0.8, endCard: 5});
export const EP04_FRAMES = Math.ceil(TL.duration * FPS);
const A = (line: number, word?: string, occ?: number, edge?: 'start' | 'end', offset?: number) => at(TL, {line, word, occ, edge, offset});
const PLACES: Record<string, string> = {match: 'Match day', after: 'After the match', morning: 'Next morning', night: 'Late at night'};
const RED = '#DA291C';

const ST: Staging = {
	speakerZoom: 1.12,
	sceneCast: {
		match: {Jean: {x: 560, pose: 'crossed', expr: 'smug', look: 1}, Cee: {x: 1180, pose: 'cheer', expr: 'happy', look: 1}},
		after: {Jean: {x: 620, pose: 'down', expr: 'happy', look: 1}, Cee: {x: 1150, pose: 'down', expr: 'sad', look: -1}},
		morning: {Jean: {x: 620, pose: 'hip', expr: 'happy', look: 1}, Cee: {x: 1150, pose: 'tea', expr: 'tired', look: -1}},
		night: {Jean: {x: -300, pose: 'point', expr: 'smug', look: 1}, Cee: {x: 1150, pose: 'phone', expr: 'neutral', look: 1}},
	},
	beats: {
		1: [{cam: 'wide', cast: {Cee: {pose: 'cheer', expr: 'happy'}}}],
		2: [{cast: {Jean: {pose: 'crossed', expr: 'smug'}, Cee: {pose: 'down', look: -1}}}],
		3: [{cast: {Cee: {pose: 'point', expr: 'smug', look: 1}}}],
		4: [{cam: {z: 1.35, fx: 1250, fy: 440}, cast: {Cee: {pose: 'cheer', expr: 'happy'}}}],
		5: [{cast: {Jean: {pose: 'point', expr: 'smug'}, Cee: {pose: 'cheer', expr: 'happy'}}}, {at: 'replay', cast: {Cee: {pose: 'down', expr: 'shocked', look: -1}}}, {at: 'Arsenal', cam: {z: 1.4, fx: 1560, fy: 520}}],
		6: [{cam: {z: 1.5, fx: 1150, fy: 420}, cast: {Cee: {pose: 'facepalm', expr: 'sad'}}}],
		7: [{cast: {Jean: {pose: 'chest', expr: 'sweet'}, Cee: {pose: 'down', expr: 'sad'}}}, {at: 'Championship', cast: {Jean: {pose: 'present', expr: 'happy'}, Cee: {expr: 'shocked'}}}],
		8: [{cast: {Cee: {pose: 'angry', expr: 'angry'}, Jean: {expr: 'smug'}}}],
		9: [{cast: {Jean: {pose: 'phone', expr: 'smug'}, Cee: {pose: 'down', expr: 'annoyed'}}}],
		10: [{cam: 'wide', cast: {Jean: {pose: 'present', expr: 'happy'}, Cee: {expr: 'confused'}}}],
		11: [{cast: {Cee: {pose: 'shrug', expr: 'confused'}}}],
		12: [{cast: {Jean: {pose: 'point', expr: 'sweet'}}}, {at: 'jacket', cast: {Jean: {pose: 'chest', expr: 'smug'}, Cee: {expr: 'annoyed'}}}],
		13: [{cast: {Cee: {pose: 'angry', expr: 'annoyed'}}}],
		14: [{cast: {Jean: {pose: 'present', expr: 'happy'}}}],
		15: [{cast: {Cee: {pose: 'note', expr: 'shocked'}}}],
		16: [{cast: {Jean: {pose: 'chest', expr: 'sweet'}, Cee: {pose: 'facepalm', expr: 'tired'}}}],
		17: [{cam: 'wide', cast: {Jean: {pose: 'up', expr: 'happy'}}}],
		18: [{cast: {Cee: {pose: 'tea', expr: 'tired'}}}],
		19: [{cast: {Jean: {pose: 'point', expr: 'smug'}}}, {at: 'bottom', cast: {Cee: {expr: 'annoyed'}}}],
		20: [{cast: {Cee: {pose: 'point', expr: 'angry'}}}, {at: 'see', cast: {Cee: {pose: 'cheer', expr: 'smug'}}}],
		21: [{cast: {Jean: {pose: 'crossed', expr: 'smug'}, Cee: {pose: 'down', expr: 'neutral'}}}],
		22: [{cast: {Cee: {pose: 'shrug', expr: 'smug'}}}],
		23: [{cast: {Jean: {pose: 'present', expr: 'happy', x: 820}, Cee: {pose: 'hug', expr: 'confused', x: 1100}}}],
		24: [{cam: {z: 1.3, fx: 1150, fy: 460}, cast: {Cee: {pose: 'phone', expr: 'neutral'}}}],
		25: [{cam: 'wide', cast: {Jean: {x: 760, pose: 'point', expr: 'smug'}, Cee: {pose: 'phone', expr: 'shocked', look: -1}}}],
		26: [{cam: {z: 1.45, fx: 1150, fy: 430}, cast: {Cee: {pose: 'facepalm', expr: 'tired'}}}],
	},
};

const sceneStart = (p: string) => TL.scenes.find((s) => s.place === p)!.start;
const MATCH = sceneStart('match'), AFTER = sceneStart('after'), MORNING = sceneStart('morning'), NIGHT = sceneStart('night');

// TV picture (drawn inside the room, so the camera moves with it)
const TV: React.FC<{t: number}> = ({t}) => {
	const box: React.CSSProperties = {position: 'absolute', left: 1546, top: 486, width: 288, height: 178, background: '#1F6B3A', color: '#fff', fontFamily: 'Fredoka', fontWeight: 700, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', overflow: 'hidden'};
	if (t < AFTER) {
		const replay = t >= A(5, 'replay');
		const goal = t >= A(4) && !replay;
		const full = t >= A(5, 'Three-two');
		return (
			<div style={box}>
				<div style={{position: 'absolute', left: 8, top: 6, fontSize: 18, background: replay ? '#F4D35E' : RED, color: replay ? K : '#fff', padding: '0 8px', borderRadius: 4}}>{replay ? 'REPLAY' : 'LIVE'}</div>
				{goal ? <div style={{fontSize: 64, color: '#F4D35E', transform: `scale(${1 + 0.08 * Math.sin(t * 20)})`}}>GOAL!</div> : full ? (
					<>
						<div style={{fontSize: 20}}>FULL TIME</div>
						<div style={{fontSize: 30, lineHeight: 1.1}}>Arsenal 3–2<br />Man United</div>
					</>
				) : <div style={{fontSize: 30}}>Arsenal<br />v Man United</div>}
			</div>
		);
	}
	const rows: [number, string, number][] = [[18, 'C. Palace', 12], [19, 'Ipswich', 12], [20, 'Man United', 11]];
	return (
		<div style={{...box, background: '#2C3247', justifyContent: 'flex-start', paddingTop: 10, fontSize: 24}}>
			<div style={{fontSize: 18, color: '#F4D35E', marginBottom: 4}}>PREMIER LEAGUE TABLE</div>
			{rows.map(([p, n, pts]) => (
				<div key={p} style={{display: 'flex', width: 260, justifyContent: 'space-between', background: n === 'Man United' ? RED : 'transparent', padding: '2px 8px', marginTop: 4}}>
					<span>{p}. {n}</span><span>{pts}</span>
				</div>
			))}
		</div>
	);
};

// red pennant on the wall (plain, no crest)
const Pennant: React.FC<{t: number}> = ({t}) => (
	<svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
		<path d={`M980 190 L1240 ${235 + Math.sin(t * 2) * 3} L980 280 Z`} fill={RED} stroke={K} strokeWidth={5} strokeLinejoin="round" />
		<rect x={972} y={180} width={10} height={110} fill="#8A5A3C" stroke={K} strokeWidth={3} />
		<text x={1060} y={246} fontFamily="Fredoka" fontWeight={700} fontSize={32} fill="#fff">UNITED</text>
	</svg>
);

// suitcase Jean "packs" for Cee
const Suitcase: React.FC<{t: number}> = ({t}) => {
	const a = A(10, 'packing');
	if (t < a || t >= MORNING) return null;
	const s = popIn((t - a) / 0.35);
	return (
		<div style={{position: 'absolute', left: 820, top: 760, transform: `scale(${s})`, transformOrigin: 'bottom center'}}>
			<svg width={230} height={200} viewBox="0 0 230 200">
				<path d="M85 40 L85 15 L145 15 L145 40" fill="none" stroke={K} strokeWidth={10} />
				<rect x={10} y={40} width={210} height={150} rx={18} fill={RED} stroke={K} strokeWidth={6} />
				<rect x={30} y={95} width={170} height={44} rx={8} fill="#F4D35E" stroke={K} strokeWidth={4} transform="rotate(-6 115 117)" />
				<text x={115} y={126} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={22} fill={K} transform="rotate(-6 115 117)">CHAMPIONSHIP</text>
			</svg>
		</div>
	);
};

// screen-space cards
const Pop: React.FC<{t: number; a: number; b: number; children: React.ReactNode; top?: number; rot?: number}> = ({t, a, b, children, top = 110, rot = -3}) => {
	if (t < a - 0.1 || t > b) return null;
	const s = popIn((t - a + 0.1) / 0.35) * (t > b - 0.25 ? (b - t) / 0.25 : 1);
	return <AbsoluteFill style={{alignItems: 'center', paddingTop: top}}><div style={{transform: `scale(${s}) rotate(${rot}deg)`}}>{children}</div></AbsoluteFill>;
};
const card: React.CSSProperties = {background: '#FFFDF4', border: `6px solid ${K}`, boxShadow: '0 14px 0 rgba(0,0,0,.3)', fontFamily: 'Fredoka', fontWeight: 600, color: '#2C3440', borderRadius: 18};

const Battery: React.FC<{t: number}> = ({t}) => (
	<Pop t={t} a={A(9, 'battery')} b={A(9, undefined, undefined, 'end', 0.6)} rot={4}>
		<div style={{...card, padding: '26px 40px', display: 'flex', gap: 60, alignItems: 'center'}}>
			<div style={{textAlign: 'center'}}>
				<svg width={190} height={90} viewBox="0 0 190 90"><rect x={4} y={4} width={166} height={82} rx={14} fill="#fff" stroke={K} strokeWidth={6} /><rect x={170} y={30} width={14} height={30} fill={K} /><rect x={14} y={14} width={22} height={62} rx={5} fill="#E2574C" /></svg>
				<div style={{fontSize: 52}}>12%</div>
			</div>
			<div style={{fontSize: 70, color: '#9A9AA6'}}>vs</div>
			<div style={{textAlign: 'center'}}>
				<div style={{fontSize: 30, color: RED}}>MAN UNITED</div>
				<div style={{fontSize: 96, lineHeight: 1}}>11 pts</div>
			</div>
		</div>
	</Pop>
);

const Fixtures: React.FC<{t: number}> = ({t}) => (
	<Pop t={t} a={A(14, 'printed')} b={A(16, undefined, undefined, 'end', 0.5)} top={30} rot={-2}>
		<div style={{...card, width: 1500, padding: '18px 40px', fontSize: 38, lineHeight: 1.3}}>
			<div style={{display: 'flex', alignItems: 'baseline', gap: 24}}><span style={{fontSize: 52, color: RED, fontWeight: 700}}>CEE'S NEW FIXTURES</span><span style={{fontSize: 32, color: '#9A9AA6'}}>The Championship · next season</span></div>
			<div style={{display: 'flex', justifyContent: 'space-between', marginTop: 6}}><span>Tuesday 7:45pm · rain 🌧</span><span>Saturday · very cold 🥶</span><span>Tuesday again · jacket 🧥</span></div>
			<div style={{textAlign: 'right', fontSize: 30}}>With love, Jean ♥</div>
		</div>
	</Pop>
);

const Plates: React.FC<{t: number}> = ({t}) => (
	<Pop t={t} a={A(22, 'plates')} b={A(23, undefined, undefined, 'end', 0.3)} top={130} rot={3}>
		<div style={{...card, padding: '20px 40px', fontSize: 60, textAlign: 'center'}}>
			🍽️ THE BET 🍽️
			<div style={{fontSize: 40}}>United lose → Cee washes plates for 1 month</div>
		</div>
	</Pop>
);

const Search: React.FC<{t: number}> = ({t}) => (
	<Pop t={t} a={A(24, 'Who')} b={A(25, undefined, undefined, 'end', 0.3)} top={120} rot={0}>
		<div style={{...card, borderRadius: 60, padding: '22px 46px', fontSize: 54, display: 'flex', gap: 24, alignItems: 'center', background: '#fff'}}>
			<span>🔍</span>
			<span>Who plays in the Championship?</span>
		</div>
	</Pop>
);

const TitleCard: React.FC<{t: number}> = ({t}) => {
	if (t >= TL.titleEnd) return null;
	const out = t > TL.titleEnd - 0.3 ? (t - (TL.titleEnd - 0.3)) / 0.3 : 0;
	return (
		<AbsoluteFill style={{background: '#2C3247', justifyContent: 'center', alignItems: 'center', opacity: 1 - out, gap: 24, textAlign: 'center'}}>
			<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 44, color: '#F4D35E', transform: `scale(${popIn(t / 0.4)})`}}>Family Style Funnies</div>
			<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 120, color: '#fff', transform: `scale(${popIn((t - 0.25) / 0.45)})`}}>Championship Man</div>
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

type Fx = {t: number; file: string; vol?: number};
const SFX: Fx[] = [
	{t: 0.2, file: 'pop', vol: 0.5},
	{t: A(4), file: 'whoosh-ding', vol: 0.6},
	{t: A(5, 'replay'), file: 'record-scratch', vol: 0.7},
	{t: A(5, 'Three-two'), file: 'whistle', vol: 0.5},
	{t: A(6, undefined, undefined, 'end', 0.1), file: 'sad-trombone', vol: 0.6},
	{t: A(7, 'Championship'), file: 'pop', vol: 0.6},
	{t: A(9, 'battery'), file: 'pop', vol: 0.5},
	{t: A(10, 'packing'), file: 'pop', vol: 0.6},
	{t: A(14, 'printed'), file: 'sparkle', vol: 0.6},
	{t: A(22, 'plates'), file: 'pop', vol: 0.5},
	{t: A(23, 'Deal'), file: 'ka-ching', vol: 0.5},
	{t: A(24), file: 'phone-taps', vol: 0.6},
	{t: A(25), file: 'record-scratch', vol: 0.7},
	{t: A(26, undefined, undefined, 'end', 0.2), file: 'sad-trombone', vol: 0.6},
	{t: TL.endCardStart, file: 'jingle', vol: 0.7},
];

export const Ep04: React.FC = () => {
	const t = useCurrentFrame() / FPS;
	const cast = castAt(TL, ST, t);
	const cam = camAt(TL, ST, t, (who: Who, tt: number) => castAt(TL, ST, tt)[who]?.x ?? 960);
	const scene = currentScene(TL, t);
	const night = scene.place === 'night';
	const shakeT = t - A(8);
	const shake = shakeT >= 0 && shakeT < 0.4 ? Math.sin(shakeT * 90) * 12 * (1 - shakeT / 0.4) : 0;
	return (
		<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
			<AbsoluteFill style={{transform: `translate(${960 + shake}px, 540px) scale(${cam.z}) translate(${-cam.fx}px, ${-(cam.fy ?? 540)}px)`, transformOrigin: '0 0'}}>
				<Home />
				<Pennant t={t} />
				<TV t={t} />
				{night && <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, background: 'rgba(20,24,48,0.55)'}} />}
				<Suitcase t={t} />
				{(['Cee', 'Jean'] as Who[]).map((who) => cast[who] && <Actor key={who} who={who} s={cast[who]!} mouth={mouthAt(TL, who, t)} t={t} extra={who === 'Jean' ? {shoes: 'slippers'} : undefined} />)}
			</AbsoluteFill>
			<PlaceLabel tl={TL} t={t} names={PLACES} />
			<Captions tl={TL} t={t} />
			<Battery t={t} />
			<Fixtures t={t} />
			<Plates t={t} />
			<Search t={t} />
			<TitleCard t={t} />
			<EndCard t={t} />
			{TL.lines.map((l) => (
				<Sequence key={l.n} from={Math.round(l.start * FPS)} durationInFrames={Math.ceil((l.end - l.start) * FPS) + 6}>
					<Audio src={staticFile(`ep04/voice/${l.file}`)} />
				</Sequence>
			))}
			<Sequence from={Math.round(MATCH * FPS)} durationInFrames={Math.round((A(5, 'replay') - MATCH) * FPS)}>
				<Audio src={staticFile('sfx/crowd.mp3')} volume={0.2} loop />
			</Sequence>
			<Sequence from={Math.round(AFTER * FPS)} durationInFrames={Math.round((TL.endCardStart - AFTER) * FPS)}>
				<Audio src={staticFile('sfx/room-tone.mp3')} volume={0.18} loop />
			</Sequence>
			{SFX.map((f, i) => (
				<Sequence key={'fx' + i} from={Math.max(0, Math.round(f.t * FPS))}>
					<Audio src={staticFile(`sfx/${f.file}.mp3`)} volume={f.vol ?? 0.6} />
				</Sequence>
			))}
		</AbsoluteFill>
	);
};
