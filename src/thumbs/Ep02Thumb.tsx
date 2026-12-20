import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Jean, Cee, K} from '../characters/characters';
import {loadHouseFonts} from '../fonts/fonts';
loadHouseFonts();

const Burst: React.FC<{color: string; color2: string}> = ({color, color2}) => (
	<svg width={1920} height={1080} style={{position: 'absolute'}}>
		<rect width={1920} height={1080} fill={color} />
		{Array.from({length: 24}).map((_, i) => {
			const a1 = (i / 24) * Math.PI * 2, a2 = ((i + 0.5) / 24) * Math.PI * 2;
			return i % 2 ? null : <path key={i} d={`M960 600 L${960 + Math.cos(a1) * 2200} ${600 + Math.sin(a1) * 2200} L${960 + Math.cos(a2) * 2200} ${600 + Math.sin(a2) * 2200} Z`} fill={color2} />;
		})}
	</svg>
);
const Big: React.FC<{size: number; color: string; children: React.ReactNode; rot?: number; style?: React.CSSProperties}> = ({size, color, children, rot = 0, style}) => (
	<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, lineHeight: 1, color, WebkitTextStroke: `${Math.round(size / 9)}px ${K}`, paintOrder: 'stroke fill', transform: `rotate(${rot}deg)`, textShadow: `0 ${size / 14}px 0 ${K}`, ...style}}>{children}</div>
);

// Fredoka has no ₦, so draw it: an N with two bars through it.
const Naira: React.FC<{size: number; color: string}> = ({size, color}) => {
	const bar = (top: number) => <span style={{position: 'absolute', left: -size * 0.08, right: -size * 0.08, top: top * size, height: size * 0.09, background: color, border: `${Math.round(size / 40)}px solid ${K}`, borderRadius: 6}} />;
	return <span style={{position: 'relative', display: 'inline-block'}}>N{bar(0.36)}{bar(0.56)}</span>;
};

export const Ep02Thumb: React.FC<{variant: 'A' | 'B'}> = ({variant}) => {
	if (variant === 'A')
		return (
			<AbsoluteFill>
				<Burst color="#F4D35E" color2="#F7C843" />
				<div style={{position: 'absolute', left: 120, top: 330, width: 560, height: 1120}}><Jean height={1120} pose="point" expr="smug" look={1} /></div>
				<div style={{position: 'absolute', left: 1180, top: 300, width: 690, height: 1170}}><Cee height={1170} pose="facepalm" expr="tired" look={-1} /></div>
				<Big size={250} color="#fff" rot={-4} style={{position: 'absolute', left: 520, top: 60}}><Naira size={250} color="#fff" />200,000</Big>
				<Big size={150} color="#E2574C" rot={-4} style={{position: 'absolute', left: 770, top: 330}}>AGAIN?!</Big>
			</AbsoluteFill>
		);
	return (
		<AbsoluteFill>
			<Burst color="#8FD3F4" color2="#7CC6EB" />
			<div style={{position: 'absolute', left: 140, top: 330, width: 560, height: 1120}}><Jean height={1120} pose="chest" expr="sad" look={1} /></div>
			<div style={{position: 'absolute', left: 1200, top: 300, width: 690, height: 1170}}><Cee height={1170} pose="shrug" expr="annoyed" look={-1} /></div>
			<div style={{position: 'absolute', left: 560, top: 60, background: '#fff', border: `8px solid ${K}`, borderRadius: 40, padding: '24px 40px', transform: 'rotate(-3deg)', boxShadow: `0 12px 0 ${K}`}}>
				<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 96, color: K, lineHeight: 1.05}}>"If not because<br />I lent my husband…"</div>
			</div>
			<div style={{position: 'absolute', left: 640, top: 830, background: '#E2574C', border: `8px solid ${K}`, borderRadius: 30, padding: '10px 36px', transform: 'rotate(4deg)', boxShadow: `0 10px 0 ${K}`}}>
				<Big size={130} color="#fff">EVERY DAY</Big>
			</div>
		</AbsoluteFill>
	);
};
