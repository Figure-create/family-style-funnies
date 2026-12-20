import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Jean, Cee, Trader, Gateman} from './characters/characters';
// A reference sheet of the cast in several poses, used to check drawings.
export const CastSheet: React.FC = () => (
	<AbsoluteFill style={{background: '#F3E9D8', flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-around', padding: 40}}>
		<Trader height={520} expr="happy" pose="offer" mouth={0.5} />
		<Gateman height={560} expr="neutral" pose="down" />
		<Jean height={520} expr="sad" pose="bag" />
		<Jean height={520} expr="happy" pose="phone" shoes="slippers" />
		<Cee height={560} expr="angry" pose="angry" mouth={0.8} />
		<Cee height={560} expr="tired" pose="facepalm" />
		<Trader height={520} expr="sad" pose="chest" />
		<Gateman height={560} expr="happy" pose="salute" mouth={0.5} />
	</AbsoluteFill>
);
