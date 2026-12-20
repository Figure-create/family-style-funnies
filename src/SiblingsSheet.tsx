import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Tobi, Ada, Jean, Cee, Expr} from './characters/characters';
import {loadHouseFonts} from './fonts/fonts';
loadHouseFonts();
const row: [string, Expr][] = [['down', 'neutral'], ['point', 'smug'], ['cheer', 'happy'], ['crossed', 'annoyed'], ['shrug', 'confused'], ['phone', 'tired'], ['chest', 'sad'], ['plead', 'shocked']];
export const SiblingsSheet: React.FC = () => (
	<AbsoluteFill style={{background: '#FFF6E6'}}>
		{row.map(([p, e], i) => (
			<React.Fragment key={i}>
				<div style={{position: 'absolute', left: 30 + i * 230, top: 20}}><Tobi height={500} pose={p} expr={e} mouth={i === 2 ? 0.7 : 0} look={0.5} /></div>
				<div style={{position: 'absolute', left: 60 + i * 230, top: 560}}><Ada height={430} pose={p} expr={e} look={-0.5} /></div>
			</React.Fragment>
		))}
		<div style={{position: 'absolute', right: 20, bottom: 20, display: 'flex', alignItems: 'flex-end', gap: 0, transform: 'scale(0.6)', transformOrigin: 'bottom right'}}>
			<Jean height={560} /><Cee height={610} /><Tobi height={520} /><Ada height={430} />
		</div>
	</AbsoluteFill>
);
