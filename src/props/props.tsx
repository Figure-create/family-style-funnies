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
