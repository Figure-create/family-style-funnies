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
		<Big size={190} color="#F4D35E" rot={-4} style={{position: 'absolute', left: 470, top: 70}}>CHAMPIONSHIP</Big>
		<Big size={170} color="#fff" rot={-4} style={{position: 'absolute', left: 760, top: 300}}>MAN?!</Big>
	</AbsoluteFill>
);
