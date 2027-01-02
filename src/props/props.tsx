// Family Style Funnies — props shared between episodes. Each is an <svg>-ready group unless noted.
import React from 'react';
import {K} from '../characters/characters';

// "Big Boy", Cee's fifteen-year-old generator. About 240×200, origin top-left.
export const Generator: React.FC<{x: number; y: number; s?: number; shake?: number; label?: boolean}> = ({x, y, s = 1, shake = 0, label = true}) => (
	<g transform={`translate(${x + shake},${y}) scale(${s})`}>
		<path d="M18 186 L18 60 L222 60 L222 186 M18 100 L222 100" fill="none" stroke={K} strokeWidth={18} strokeLinejoin="round" strokeLinecap="round" />
		<rect x={38} y={92} width={164} height={88} rx={10} fill="#9AA3B2" stroke={K} strokeWidth={5} />
		<rect x={30} y={22} width={180} height={62} rx={18} fill="#E2574C" stroke={K} strokeWidth={5} />
		<rect x={98} y={4} width={42} height={20} rx={6} fill="#2C3247" stroke={K} strokeWidth={5} />
		<circle cx={78} cy={136} r={30} fill="#5A5F6B" stroke={K} strokeWidth={5} />
		<circle cx={78} cy={136} r={12} fill="#F4D35E" stroke={K} strokeWidth={4} />
		<path d="M78 136 L112 118 L120 124" stroke={K} strokeWidth={5} fill="none" strokeLinecap="round" />
		<rect x={128} y={108} width={60} height={54} rx={5} fill="#2C3247" stroke={K} strokeWidth={4} />
		<circle cx={144} cy={126} r={7} fill="#6FCF7A" stroke={K} strokeWidth={2} />
		<circle cx={170} cy={126} r={7} fill="#E2574C" stroke={K} strokeWidth={2} />
		<rect x={138} y={142} width={40} height={10} fill="#F7EEDC" stroke={K} strokeWidth={2} />
		{label && <text x={120} y={64} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={34} fill="#fff">BIG BOY</text>}
		{/* plaster on the tank: he has had a hard life */}
		<g transform="rotate(-24 190 100)"><rect x={168} y={86} width={46} height={18} rx={8} fill="#F0C9A4" stroke={K} strokeWidth={3} /><path d="M184 88 L184 102 M198 88 L198 102" stroke={K} strokeWidth={2} /></g>
	</g>
);
export const Tarp: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g transform={`translate(${x},${y})`}>
		<path d="M-14 192 Q-6 60 40 14 Q120 -14 200 14 Q246 60 254 192 Q226 176 200 194 Q170 176 140 194 Q110 176 80 194 Q50 176 20 194 Z" fill="#3E6FB0" stroke={K} strokeWidth={5} strokeLinejoin="round" />
		<path d="M44 40 Q34 100 26 166 M118 20 Q112 100 118 172 M196 40 Q208 100 214 166" stroke="#2F578F" strokeWidth={6} fill="none" strokeLinecap="round" />
	</g>
);
export const Wheelbarrow: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g transform={`translate(${x},${y})`}>
		<path d="M-60 50 L90 120 L250 140" stroke={K} strokeWidth={16} strokeLinecap="round" fill="none" />
		<path d="M-60 50 L90 120 L250 140" stroke="#C99A55" strokeWidth={8} strokeLinecap="round" fill="none" />
		<path d="M20 30 L270 14 L216 118 L74 118 Z" fill="#4C9A3C" stroke={K} strokeWidth={6} strokeLinejoin="round" />
		<path d="M20 30 L270 14" stroke={K} strokeWidth={12} strokeLinecap="round" />
		<path d="M86 122 L70 186" stroke={K} strokeWidth={12} strokeLinecap="round" />
		<circle cx={246} cy={152} r={38} fill="#1E1A1A" stroke={K} strokeWidth={5} />
		<circle cx={246} cy={152} r={15} fill="#C9C3B8" />
	</g>
);
// A fried drumstick, about 80×110.
export const Meat: React.FC<{x: number; y: number; s?: number; rot?: number; bone?: boolean}> = ({x, y, s = 1, rot = 0, bone}) => (
	<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
		<path d="M0 10 L0 62" stroke={K} strokeWidth={20} strokeLinecap="round" />
		<circle cx={-8} cy={64} r={11} fill="#FBF6EC" stroke={K} strokeWidth={4} />
		<circle cx={8} cy={64} r={11} fill="#FBF6EC" stroke={K} strokeWidth={4} />
		<path d="M0 8 L0 60" stroke="#FBF6EC" strokeWidth={12} strokeLinecap="round" />
		{bone ? (
			<><circle cx={-8} cy={0} r={11} fill="#FBF6EC" stroke={K} strokeWidth={4} /><circle cx={8} cy={0} r={11} fill="#FBF6EC" stroke={K} strokeWidth={4} /></>
		) : (
			<><path d="M0 36 Q-40 22 -36 -14 Q-28 -50 0 -50 Q28 -50 36 -14 Q40 22 0 36 Z" fill="#B5652B" stroke={K} strokeWidth={5} /><path d="M-18 -24 Q-10 -38 4 -36" stroke="#E09A5A" strokeWidth={6} fill="none" strokeLinecap="round" /></>
		)}
	</g>
);

// ── Ep09 detective props ──
// Places children in a character's own drawing space (feet at y = 960), so hats and hand props follow the breathing.
export const OnJean: React.FC<{x: number; t: number; children: React.ReactNode}> = ({x, t, children}) => <g transform={`translate(${x - 140},${400 + Math.sin(t * 2.2 + 4) * 3}) scale(1.4)`}>{children}</g>;
export const OnCee: React.FC<{x: number; t: number; children: React.ReactNode}> = ({x, t, children}) => <g transform={`translate(${x - 180.2},${350 + Math.sin(t * 2.2 + 3) * 3}) scale(1.386) translate(20,0)`}>{children}</g>;
export const DetectiveHat: React.FC = () => (
	<g stroke={K} strokeWidth={3} strokeLinejoin="round">
		<path d="M58 64 Q54 14 100 10 Q146 14 142 64 Z" fill="#B98A5E" />
		<path d="M78 14 Q72 40 76 62 M122 14 Q128 40 124 62 M58 42 Q100 30 142 42" stroke="#8A5A3C" strokeWidth={4} fill="none" />
		<path d="M100 12 Q80 -6 74 6 Q76 18 100 12 Q120 -6 126 6 Q124 18 100 12 Z" fill="#8A5A3C" />
		<path d="M44 66 Q100 44 156 66 Q150 76 100 66 Q50 76 44 66 Z" fill="#9C7046" />
	</g>
);
export const Bonnet: React.FC = () => (
	<g stroke={K} strokeWidth={3} strokeLinejoin="round">
		<path d="M58 66 Q44 8 100 6 Q156 8 142 66 Q100 50 58 66 Z" fill="#F27BA6" />
		<path d="M56 62 Q100 44 144 62 L146 72 Q100 54 54 72 Z" fill="#FBC4D8" />
		{[[78, 28], [104, 20], [126, 36], [94, 42]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={4} fill="#fff" stroke="none" />)}
	</g>
);
export const Magnifier: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
	<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
		<path d="M0 0 L0 -44" stroke={K} strokeWidth={18} strokeLinecap="round" /><path d="M0 0 L0 -44" stroke="#8A5A3C" strokeWidth={10} strokeLinecap="round" />
		<circle cx={0} cy={-84} r={38} fill="#CFEAF5" fillOpacity={0.75} stroke={K} strokeWidth={14} /><circle cx={0} cy={-84} r={38} fill="none" stroke="#F4D35E" strokeWidth={6} />
		<path d="M-18 -92 Q-12 -106 2 -108" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" />
	</g>
);
// The family pot, base centre at (x, y). lid: 0 on, 1 lifted away.
export const MeatPot: React.FC<{x: number; y: number; s?: number; lid?: number; meats?: number}> = ({x, y, s = 1, lid = 0, meats = 3}) => (
	<g transform={`translate(${x},${y}) scale(${s})`}>
		{lid > 0.05 && Array.from({length: meats}).map((_, i) => <Meat key={i} x={-58 + i * (116 / Math.max(1, meats - 1))} y={-112 - (i % 2) * 12} s={0.62} rot={-22 + i * 22} />)}
		<path d="M-92 -74 L-122 -74 L-122 -48 L-92 -48 M92 -74 L122 -74 L122 -48 L92 -48" fill="none" stroke={K} strokeWidth={11} strokeLinejoin="round" />
		<path d="M-94 -104 L94 -104 L84 -12 Q82 0 70 0 L-70 0 Q-82 0 -84 -12 Z" fill="#C94F45" stroke={K} strokeWidth={5} strokeLinejoin="round" />
		<path d="M-74 -84 L-68 -24" stroke="#E58A80" strokeWidth={9} strokeLinecap="round" />
		<g transform={`translate(${lid * 20},${-lid * 102}) rotate(${lid * 90})`}><path d="M-100 -104 Q0 -152 100 -104 Z" fill="#A83F37" stroke={K} strokeWidth={5} strokeLinejoin="round" /><circle cx={0} cy={-136} r={11} fill="#F4D35E" stroke={K} strokeWidth={4} /></g>
	</g>
);
// A very judgmental cabbage on a plate.
export const Cabbage: React.FC<{x: number; y: number; s?: number; t: number; look?: number}> = ({x, y, s = 1, t, look = 0}) => {
	const blink = t % 2.4 > 2.25;
	return (
		<g transform={`translate(${x},${y}) scale(${s})`}>
			<ellipse cx={0} cy={0} rx={120} ry={22} fill="#fff" stroke={K} strokeWidth={5} />
			<path d="M-76 -6 Q-110 -60 -66 -96 Q-40 -140 6 -130 Q60 -138 76 -90 Q108 -52 76 -6 Q0 14 -76 -6 Z" fill="#8CC56B" stroke={K} strokeWidth={5} strokeLinejoin="round" />
			<path d="M-76 -6 Q-70 -66 -22 -84 M76 -6 Q72 -60 30 -90 M0 -128 Q-14 -106 0 -88 M-60 -30 L-82 -50 M58 -30 L84 -50" stroke="#5E9A45" strokeWidth={5} fill="none" strokeLinecap="round" />
			{[-26, 26].map((d) => blink ? <path key={d} d={`M${d - 16} -52 L${d + 16} -52`} stroke={K} strokeWidth={6} strokeLinecap="round" /> : <g key={d}><circle cx={d} cy={-52} r={19} fill="#fff" stroke={K} strokeWidth={4} /><circle cx={d + look * 7} cy={-54} r={8} fill={K} /><path d={`M${d - 20} -62 L${d + 20} -62`} stroke={K} strokeWidth={7} strokeLinecap="round" /></g>)}
			<path d="M-14 -20 L14 -20" stroke={K} strokeWidth={5} strokeLinecap="round" />
		</g>
	);
};
