// Split-screen thumbnail: Ada whispering on the left, Tobi with a price tag on the right.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Tobi, Ada, K} from '../characters/characters';
import {loadHouseFonts} from '../fonts/fonts';
loadHouseFonts();

const Big: React.FC<{size: number; color: string; children: React.ReactNode; rot?: number; style?: React.CSSProperties}> = ({size, color, children, rot = 0, style}) => (
	<div style={{position: 'absolute', whiteSpace: 'nowrap', fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, lineHeight: 1, color, WebkitTextStroke: `${Math.round(size / 9)}px ${K}`, paintOrder: 'stroke fill', transform: `rotate(${rot}deg)`, textShadow: `0 ${size / 14}px 0 ${K}`, ...style}}>{children}</div>
);
const Naira: React.FC<{size: number}> = ({size}) => {
	const bar = (top: number) => <span style={{position: 'absolute', left: -size * 0.06, right: -size * 0.06, top: top * size, height: size * 0.08, background: K}} />;
	return <span style={{position: 'relative', display: 'inline-block'}}>N{bar(0.5)}{bar(0.68)}</span>;
};

export const Ep05Thumb: React.FC = () => (
	<AbsoluteFill style={{background: '#8FD3F4'}}>
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			{Array.from({length: 24}).map((_, i) => { const a = (i / 12) * Math.PI, b = ((i + 0.5) / 12) * Math.PI; return <path key={i} d={`M1330 640 L${1330 + Math.cos(a) * 2400} ${640 + Math.sin(a) * 2400} L${1330 + Math.cos(b) * 2400} ${640 + Math.sin(b) * 2400} Z`} fill="#7CC6EB" />; })}
			<path d="M-20 -20 L820 -20 L640 1100 L-20 1100 Z" fill="#D45A88" stroke={K} strokeWidth={14} />
		</svg>
		<div style={{position: 'absolute', left: 20, top: 250}}><Ada height={1250} pose="point" expr="smug" look={1} /></div>
		<div style={{position: 'absolute', left: 990, top: 270}}><Tobi height={1360} pose="cheer" expr="shocked" mouth={0.9} look={-1} /></div>
		<Big size={178} color="#fff" rot={-4} style={{left: 640, top: 80}}>DAD SOLD YOU</Big>
		<svg width={1920} height={1080} style={{position: 'absolute'}}><path d="M1330 700 Q1200 780 1130 860" stroke={K} strokeWidth={10} fill="none" /></svg>
		<div style={{position: 'absolute', left: 1010, top: 830, background: '#F4D35E', border: `10px solid ${K}`, borderRadius: 30, padding: '4px 50px 10px 90px', transform: 'rotate(-5deg)', boxShadow: `0 12px 0 ${K}`, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 150, color: K, lineHeight: 1.15}}>
			<span style={{position: 'absolute', left: 28, top: 74, width: 34, height: 34, borderRadius: 40, background: '#fff', border: `7px solid ${K}`}} /><Naira size={150} />20,000
		</div>
	</AbsoluteFill>
);
