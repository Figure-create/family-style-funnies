import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Jean, Cee, K} from '../characters/characters';
import {Kitchen} from '../backgrounds/backgrounds';
import {loadHouseFonts} from '../fonts/fonts';
loadHouseFonts();
const Big: React.FC<{size: number; color: string; children: React.ReactNode; rot?: number; style?: React.CSSProperties}> = ({size, color, children, rot = 0, style}) => (
	<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, lineHeight: 1, color, WebkitTextStroke: `${Math.round(size / 9)}px ${K}`, paintOrder: 'stroke fill', transform: `rotate(${rot}deg)`, textShadow: `0 ${size / 14}px 0 ${K}`, ...style}}>{children}</div>
);
export const CupboardThumb: React.FC = () => (
	<AbsoluteFill style={{background: '#DCEBE1', overflow: 'hidden'}}>
		<div style={{position: 'absolute', inset: 0, transform: 'scale(1.35) translate(-140px, 60px)', transformOrigin: '50% 0'}}>
			<Kitchen doors={[1, 1, 1, 1, 1, 1]} fridge={0.85} />
		</div>
		<div style={{position: 'absolute', left: 60, top: 300, width: 560, height: 1120}}><Jean height={1120} pose="point" expr="angry" look={1} /></div>
		<div style={{position: 'absolute', left: 1240, top: 290, width: 680, height: 1160}}><Cee height={1160} pose="shrug" expr="confused" look={-1} /></div>
		<Big size={190} color="#fff" rot={-4} style={{position: 'absolute', left: 560, top: 470}}>6 DOORS.</Big>
		<Big size={170} color="#E2574C" rot={-4} style={{position: 'absolute', left: 640, top: 690}}>AGAIN?!</Big>
	</AbsoluteFill>
);
