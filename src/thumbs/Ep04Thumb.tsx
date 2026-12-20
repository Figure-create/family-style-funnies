import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Jean, Cee, K} from '../characters/characters';
import {loadHouseFonts} from '../fonts/fonts';
loadHouseFonts();

const Burst: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute'}}>
		<rect width={1920} height={1080} fill="#E2574C" />
		{Array.from({length: 24}).map((_, i) => {
			const a1 = (i / 24) * Math.PI * 2, a2 = ((i + 0.5) / 24) * Math.PI * 2;
			return i % 2 ? null : <path key={i} d={`M960 600 L${960 + Math.cos(a1) * 2200} ${600 + Math.sin(a1) * 2200} L${960 + Math.cos(a2) * 2200} ${600 + Math.sin(a2) * 2200} Z`} fill="#D2473D" />;
		})}
	</svg>
);
const Big: React.FC<{size: number; color: string; children: React.ReactNode; rot?: number; style?: React.CSSProperties}> = ({size, color, children, rot = 0, style}) => (
	<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, lineHeight: 1, color, WebkitTextStroke: `${Math.round(size / 9)}px ${K}`, paintOrder: 'stroke fill', transform: `rotate(${rot}deg)`, textShadow: `0 ${size / 14}px 0 ${K}`, ...style}}>{children}</div>
);

export const Ep04Thumb: React.FC = () => (
	<AbsoluteFill>
		<Burst />
		<div style={{position: 'absolute', left: 110, top: 330, width: 560, height: 1120}}><Jean height={1120} pose="point" expr="smug" look={1} /></div>
		<div style={{position: 'absolute', left: 1200, top: 300, width: 690, height: 1170}}><Cee height={1170} pose="facepalm" expr="sad" look={-1} /></div>
		<svg width={520} height={260} style={{position: 'absolute', left: 1330, top: 40, transform: 'rotate(-8deg)'}}>
			<rect x={4} y={10} width={18} height={240} fill="#8A5A3C" stroke={K} strokeWidth={5} />
			<path d="M22 20 L500 95 L22 175 Z" fill="#DA291C" stroke={K} strokeWidth={8} strokeLinejoin="round" />
			<path d="M22 70 L330 96 L22 124 Z" fill="#fff" opacity={0.9} />
			<text x={190} y={112} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={58} fill={K}>MAN U</text>
		</svg>
		<div style={{position: 'absolute', left: 520, top: 60, background: '#fff', border: `8px solid ${K}`, borderRadius: 26, padding: '6px 30px', transform: 'rotate(-4deg)', boxShadow: `0 10px 0 ${K}`}}>
			<span style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 110, color: '#DA291C'}}>MAN U FAN</span>
		</div>
		<Big size={180} color="#F4D35E" rot={-4} style={{position: 'absolute', left: 420, top: 290}}>CHAMPIONSHIP</Big>
		<Big size={150} color="#fff" rot={-4} style={{position: 'absolute', left: 900, top: 490}}>?! 😂</Big>
	</AbsoluteFill>
);
