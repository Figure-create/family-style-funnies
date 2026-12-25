// Ep06 thumbnail: Cee shocked by a mountain of rice, Jean smug with the laptop. Diagonal split, not a centre burst.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Jean, Cee, K} from '../characters/characters';
import {loadHouseFonts} from '../fonts/fonts';
loadHouseFonts();

const Big: React.FC<{size: number; color: string; children: React.ReactNode; rot?: number; style?: React.CSSProperties}> = ({size, color, children, rot = 0, style}) => (
	<div style={{position: 'absolute', whiteSpace: 'nowrap', fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, lineHeight: 1, color, WebkitTextStroke: `${Math.round(size / 9)}px ${K}`, paintOrder: 'stroke fill', transform: `rotate(${rot}deg)`, textShadow: `0 ${size / 14}px 0 ${K}`, ...style}}>{children}</div>
);

export const Ep06Thumb: React.FC = () => (
	<AbsoluteFill style={{background: '#F4D35E'}}>
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			{Array.from({length: 24}).map((_, i) => { const a = (i / 12) * Math.PI, b = ((i + 0.5) / 12) * Math.PI; return <path key={i} d={`M600 760 L${600 + Math.cos(a) * 2400} ${760 + Math.sin(a) * 2400} L${600 + Math.cos(b) * 2400} ${760 + Math.sin(b) * 2400} Z`} fill="#F7C843" />; })}
			<path d="M1260 -20 L1940 -20 L1940 1100 L1080 1100 Z" fill="#8FD3F4" stroke={K} strokeWidth={14} />
			{/* the rice mountain */}
			<g transform="translate(170,0)">
				<path d="M560 1100 L560 760 Q470 720 520 640 Q470 560 560 520 Q560 420 660 430 Q700 340 800 380 Q900 330 940 430 Q1040 430 1030 530 Q1110 580 1060 660 Q1110 730 1020 770 L1020 1100 Z" fill="#FFFDF4" stroke={K} strokeWidth={12} strokeLinejoin="round" />
				{Array.from({length: 40}).map((_, i) => <ellipse key={i} cx={600 + ((i * 71) % 400)} cy={460 + ((i * 113) % 560)} rx={16} ry={7} fill="#EFE6CF" transform={`rotate(${i * 37} ${600 + ((i * 71) % 400)} ${460 + ((i * 113) % 560)})`} />)}
				<g transform="translate(860,330) rotate(24)"><ellipse rx={170} ry={30} fill="#B7BFCC" stroke={K} strokeWidth={10} /><rect x={-26} y={-44} width={52} height={28} rx={10} fill="#2C3247" stroke={K} strokeWidth={8} /></g>
				<path d="M540 900 L1040 900 L1010 1100 L570 1100 Z" fill="#9AA3B2" stroke={K} strokeWidth={12} strokeLinejoin="round" />
			</g>
		</svg>
		<div style={{position: 'absolute', left: -40, top: 300}}><Cee height={1250} pose="cheer" expr="shocked" mouth={0.9} look={1} /></div>
		<div style={{position: 'absolute', left: 1330, top: 330}}><Jean height={1150} pose="hip" expr="smug" look={-1} /></div>
		<div style={{position: 'absolute', left: 1500, top: 690, width: 300, height: 200, background: '#2C3247', border: `10px solid ${K}`, borderRadius: 16, transform: 'rotate(8deg)'}}><div style={{margin: 14, height: 152, background: '#9FE39A', borderRadius: 6}} /></div>
		<Big size={190} color="#fff" rot={-4} style={{left: 330, top: 50}}>"IT'S EASY"</Big>
		<Big size={120} color="#E2574C" rot={-4} style={{left: 560, top: 250}}>HE SAID…</Big>
	</AbsoluteFill>
);
