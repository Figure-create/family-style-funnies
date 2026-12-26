// Ep07 thumbnail: Jean whispers to a giant pink flower that has Cee's face in it. Night balcony, no burst.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Jean, Cee, K} from '../characters/characters';
import {loadHouseFonts} from '../fonts/fonts';
loadHouseFonts();

const Big: React.FC<{size: number; color: string; children: React.ReactNode; rot?: number; style?: React.CSSProperties}> = ({size, color, children, rot = 0, style}) => (
	<div style={{position: 'absolute', whiteSpace: 'nowrap', fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, lineHeight: 1, color, WebkitTextStroke: `${Math.round(size / 9)}px ${K}`, paintOrder: 'stroke fill', transform: `rotate(${rot}deg)`, textShadow: `0 ${size / 14}px 0 ${K}`, ...style}}>{children}</div>
);

const H = 1150, k = H / 440, cx = 1340, top = 270; // Cee: scale and head centre
export const Ep07Thumb: React.FC = () => (
	<AbsoluteFill style={{background: '#3FB6C9'}}>
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			<circle cx={cx} cy={top + 84 * k} r={620} fill="#5CCBDC" /><circle cx={cx} cy={top + 84 * k} r={470} fill="#8FE0EA" />
			<g transform={`translate(${cx},${top + 84 * k})`}>
				{Array.from({length: 11}).map((_, i) => <ellipse key={i} cx={0} cy={-222} rx={78} ry={128} fill={i % 2 ? '#F27BA6' : '#F7A3C2'} stroke={K} strokeWidth={12} transform={`rotate(${i * (360 / 11)})`} />)}
			</g>
		</svg>
		<div style={{position: 'absolute', left: cx - (H * 260) / 440 / 2, top}}><Cee height={H} pose="down" expr="shocked" look={-1} /></div>
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			{[-1, 1].map((d) => <path key={d} transform={`translate(${cx + d * 190},905) rotate(${d * 55}) scale(2.3)`} d="M0 0 Q-46 -50 0 -130 Q46 -50 0 0 Z M0 -8 L0 -100" fill="#6FA86A" stroke={K} strokeWidth={5} strokeLinejoin="round" />)}
			<path d={`M${cx - 250} 930 L${cx + 250} 930 L${cx + 215} 1100 L${cx - 215} 1100 Z`} fill="#C8693C" stroke={K} strokeWidth={13} strokeLinejoin="round" />
			<rect x={cx - 280} y={885} width={560} height={80} rx={16} fill="#D97B4A" stroke={K} strokeWidth={13} />
		</svg>
		<div style={{position: 'absolute', left: 120, top: 300}}><Jean height={1180} pose="phone" expr="smug" look={1} mouth={0.35} /></div>
		<Big size={165} color="#fff" rot={-4} style={{left: 60, top: 60}}>DON'T TELL</Big>
		<Big size={230} color="#F4D35E" rot={-4} style={{left: 560, top: 215}}>CEE!</Big>
	</AbsoluteFill>
);
