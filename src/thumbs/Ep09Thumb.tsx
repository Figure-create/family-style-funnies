// Ep09 thumbnails. Episode: Jean the detective, magnifier blowing up Cee's guilty eye. Short: Night Jean and the locked fridge.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Jean, Cee, K} from '../characters/characters';
import {DetectiveHat, Magnifier, Bonnet, MeatPot} from '../props/props';
import {loadHouseFonts} from '../fonts/fonts';
loadHouseFonts();
const Big: React.FC<{size: number; color?: string; rot?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({size, color = '#fff', rot = 0, style, children}) => <div style={{position: 'absolute', whiteSpace: 'nowrap', fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, lineHeight: 0.95, color, WebkitTextStroke: `${Math.round(size / 8)}px ${K}`, paintOrder: 'stroke fill', transform: `rotate(${rot}deg)`, textShadow: `0 ${size / 14}px 0 ${K}`, ...style}}>{children}</div>;
const JeanBig: React.FC<{h: number; left: number; top: number; pose: string; expr: any; look: number; hat: React.ReactNode}> = ({h, left, top, hat, ...p}) => <div style={{position: 'absolute', left, top}}><Jean height={h} {...p} /><svg width={h / 2} height={h} viewBox="0 0 200 400" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{hat}</svg></div>;

export const Ep09Thumb: React.FC = () => (
	<AbsoluteFill style={{background: '#2FA39A', overflow: 'hidden'}}>
		<svg width={1920} height={1080} style={{position: 'absolute'}}><path d="M1180 -20 L1940 -20 L1940 1100 L860 1100 Z" fill="#F4D35E" /></svg>
		<div style={{position: 'absolute', left: 1080, top: 190}}><Cee height={1500} pose="plead" expr="shocked" look={-1} /></div>
		<JeanBig h={1350} left={-110} top={250} pose="point" expr="annoyed" look={1} hat={<><DetectiveHat /><Magnifier x={200} y={92} rot={16} s={0.85} /></>} />
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			<MeatPot x={905} y={1050} s={2.1} lid={0} />
			{[[1390, 330], [1800, 360], [1830, 520]].map(([x, y], i) => <path key={i} transform={`translate(${x},${y}) scale(3.4)`} d="M0 -14 Q11 4 0 10 Q-11 4 0 -14 Z" fill="#BEE3F5" stroke={K} strokeWidth={3} />)}
		</svg>
		<Big size={208} rot={-3} style={{left: 640, top: 45}}>WHO <span style={{color: '#FF5A4A'}}>ATE</span> IT?</Big>
	</AbsoluteFill>
);

export const Ep09ShortThumb: React.FC = () => (
	<AbsoluteFill style={{background: '#F4D35E', overflow: 'hidden'}}>
		<svg width={1080} height={1920} style={{position: 'absolute'}}>
			<path d="M0 760 L1080 620 L1080 1920 L0 1920 Z" fill="#7E5FA8" />
			<rect x={290} y={560} width={500} height={1400} rx={36} fill="#F2F6FA" stroke={K} strokeWidth={12} /><path d="M290 1000 L790 1000" stroke={K} strokeWidth={9} />
			<path d="M290 560 L790 1000 M790 560 L290 1000" stroke={K} strokeWidth={42} /><path d="M290 560 L790 1000 M790 560 L290 1000" stroke="#9AA3B2" strokeWidth={24} strokeDasharray="40 14" />
			<g transform="translate(540,790) scale(3)"><path d="M-22 -24 L-22 -50 Q-22 -76 0 -76 Q22 -76 22 -50 L22 -24" fill="none" stroke={K} strokeWidth={20} /><path d="M-22 -24 L-22 -50 Q-22 -76 0 -76 Q22 -76 22 -50 L22 -24" fill="none" stroke="#C3CAD6" strokeWidth={11} /><rect x={-40} y={-32} width={80} height={66} rx={10} fill="#F4A82C" stroke={K} strokeWidth={5} /><circle cy={-4} r={9} fill={K} /><path d="M0 0 L0 18" stroke={K} strokeWidth={8} strokeLinecap="round" /></g>
		</svg>
		<div style={{position: 'absolute', left: 380, top: 800}}><Cee height={1440} pose="plead" expr="shocked" look={-1} /></div>
		<JeanBig h={1420} left={-130} top={790} pose="hip" expr="angry" look={1} hat={<Bonnet />} />
		<Big size={220} rot={-4} style={{left: 90, top: 130}}>WHO IS</Big>
		<Big size={220} rot={-4} color="#FF5A4A" style={{left: 60, top: 345, fontSize: 150}}>NIGHT JEAN?</Big>
	</AbsoluteFill>
);
