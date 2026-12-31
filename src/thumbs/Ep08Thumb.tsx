// Ep08 thumbnail: giant LIE JAR in the middle, Cee with tape over his mouth, Jean collecting. Flat two-tone background with falling notes.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Jean, Cee, K} from '../characters/characters';
import {loadHouseFonts} from '../fonts/fonts';
loadHouseFonts();

const Big: React.FC<{size: number; color: string; children: React.ReactNode; rot?: number; style?: React.CSSProperties}> = ({size, color, children, rot = 0, style}) => (
	<div style={{position: 'absolute', whiteSpace: 'nowrap', fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, lineHeight: 1, color, WebkitTextStroke: `${Math.round(size / 9)}px ${K}`, paintOrder: 'stroke fill', transform: `rotate(${rot}deg)`, textShadow: `0 ${size / 14}px 0 ${K}`, ...style}}>{children}</div>
);
// Fredoka has no ₦: an N with two bars.
const Naira: React.FC<{size: number; color: string}> = ({size, color}) => <span style={{position: 'relative', display: 'inline-block'}}>N{[0.36, 0.56].map((y) => <span key={y} style={{position: 'absolute', left: -size * 0.08, right: -size * 0.08, top: y * size, height: size * 0.09, background: color, border: `${Math.round(size / 40)}px solid ${K}`, borderRadius: 6}} />)}</span>;
const Note: React.FC<{x: number; y: number; r: number; s?: number; c: string}> = ({x, y, r, s = 2.6, c}) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><rect x={-38} y={-19} width={76} height={38} rx={4} fill={c} stroke={K} strokeWidth={4} /><circle r={10} fill="#F7EEDC" stroke={K} strokeWidth={3} /></g>;
const COL = ['#8CC58F', '#F7A3C2', '#9EC9F0'];
const H = 1240, k = H / 440, cx = 1480, top = 255;

export const Ep08Thumb: React.FC = () => (
	<AbsoluteFill style={{background: '#FF8A3D'}}>
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			<path d="M0 640 Q960 480 1920 640 L1920 1080 L0 1080 Z" fill="#F4D35E" />
			{[[90, 420, -20], [560, 420, 25], [1160, 330, -30], [1830, 330, 20], [1810, 700, -35], [640, 640, 60]].map(([x, y, r], i) => <Note key={i} x={x} y={y} r={r} c={COL[i % 3]} />)}
		</svg>
		<div style={{position: 'absolute', left: -20, top: 330}}><Jean height={1130} pose="present" expr="smug" look={1} /></div>
		<div style={{position: 'absolute', left: cx - (H * 260) / 440 / 2, top}}><Cee height={H} pose="plead" expr="shocked" look={-1} /></div>
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			<g transform={`translate(${cx},${top + 114 * k}) rotate(-5) scale(${k * 0.82})`}><path d="M-44 -15 L-38 -9 L-44 -3 L-38 4 L-44 11 L-40 16 L44 16 L38 9 L44 3 L38 -4 L44 -11 L40 -15 Z" fill="#C3CAD6" stroke={K} strokeWidth={4} strokeLinejoin="round" /><path d="M-26 -4 L24 -4" stroke="#EEF1F5" strokeWidth={5} strokeLinecap="round" /></g>
			{[[-150, 90], [150, 60], [168, 190]].map(([dx, dy], i) => <path key={i} transform={`translate(${cx + dx},${top + 90 + dy}) scale(3)`} d="M0 -14 Q11 4 0 10 Q-11 4 0 -14 Z" fill="#BEE3F5" stroke={K} strokeWidth={3} />)}
			<g transform="translate(890,1050) scale(3.3)">
				<path d="M-70 -4 Q-84 -10 -84 -34 L-84 -140 Q-84 -168 -58 -176 L58 -176 Q84 -168 84 -140 L84 -34 Q84 -10 70 -4 Z" fill="#E3F4FA" stroke={K} strokeWidth={5} strokeLinejoin="round" />
				{Array.from({length: 18}).map((_, i) => <Note key={i} x={-36 + (i % 3) * 36} y={-24 - Math.floor(i / 3) * 27} r={((i * 47) % 60) - 30} s={0.9} c={COL[(i * 2) % 3]} />)}
				<rect x={-66} y={-200} width={132} height={26} rx={8} fill="#F4D35E" stroke={K} strokeWidth={5} />
				<rect x={-78} y={-124} width={156} height={62} rx={8} fill="#FFFDF4" stroke={K} strokeWidth={5} />
				<text x={0} y={-79} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={41} fill="#D8403A">LIE JAR</text>
			</g>
		</svg>
		<Big size={225} color="#fff" rot={-3} style={{left: 90, top: 50}}><Naira size={225} color="#fff" />1,000 PER LIE</Big>
	</AbsoluteFill>
);
