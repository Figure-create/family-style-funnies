// Family Style Funnies — places, drawn at 1920×1080. Floor line is around y = 960.
// `Back` is behind the characters, `Front` (optional) is drawn in front of them.
import React from 'react';
import {K} from '../characters/characters';

const S = 5; // outline width for scenery
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
	<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
		{children}
	</svg>
);

const Sky: React.FC<{c?: string}> = ({c = '#9ED3F0'}) => <rect width={1920} height={1080} fill={c} />;
const Cloud: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<path transform={`translate(${x},${y}) scale(${s})`} d="M0 40 Q0 10 30 14 Q44 -10 74 6 Q104 -4 110 26 Q136 28 130 52 L4 52 Q-12 52 0 40 Z" fill="#fff" stroke={K} strokeWidth={4} />
);

// ── HOME: living room with the blue sofa from "I'm Not Hungry" ──
export const Home: React.FC = () => (
	<Svg>
		<rect width={1920} height={1080} fill="#EFE3CC" />
		<rect y={900} width={1920} height={180} fill="#B98A5E" />
		<rect y={884} width={1920} height={18} fill="#D9C4A0" stroke={K} strokeWidth={S} />
		<rect x={150} y={180} width={260} height={200} fill="#9ED3F0" stroke={K} strokeWidth={S} />
		<path d="M150 330 L230 250 L300 310 L350 270 L410 330 L410 380 L150 380 Z" fill="#6FA86A" stroke={K} strokeWidth={4} />
		<rect x={130} y={160} width={300} height={240} fill="none" stroke="#8A5A3C" strokeWidth={16} />
		<rect x={520} y={560} width={880} height={250} rx={40} fill="#2F4E8C" stroke={K} strokeWidth={S} />
		<rect x={560} y={700} width={800} height={150} rx={20} fill="#3A5DA0" stroke={K} strokeWidth={S} />
		<path d="M960 710 L960 850 M760 710 L760 850 M1160 710 L1160 850" stroke={K} strokeWidth={4} />
		<rect x={480} y={640} width={100} height={230} rx={30} fill="#2F4E8C" stroke={K} strokeWidth={S} />
		<rect x={1340} y={640} width={100} height={230} rx={30} fill="#2F4E8C" stroke={K} strokeWidth={S} />
		<rect x={1560} y={720} width={260} height={180} fill="#8A5A3C" stroke={K} strokeWidth={S} />
		<rect x={1530} y={470} width={320} height={210} rx={8} fill="#1E1A1A" stroke={K} strokeWidth={S} />
		<rect x={1546} y={486} width={288} height={178} fill="#3B4250" />
		<rect x={1680} y={680} width={20} height={40} fill="#1E1A1A" />
		<path d="M260 900 L260 640" stroke={K} strokeWidth={8} />
		<path d="M200 640 L320 640 L290 540 L230 540 Z" fill="#F4D35E" stroke={K} strokeWidth={S} strokeLinejoin="round" />
	</Svg>
);

// ── MARKET: stalls with striped awnings ──
const Awning: React.FC<{x: number; w: number; a: string; b: string}> = ({x, w, a, b}) => {
	const n = Math.round(w / 60);
	return (
		<g>
			<rect x={x + 10} y={330} width={14} height={560} fill="#8A5A3C" stroke={K} strokeWidth={4} />
			<rect x={x + w - 24} y={330} width={14} height={560} fill="#8A5A3C" stroke={K} strokeWidth={4} />
			{Array.from({length: n}).map((_, i) => (
				<path key={i} d={`M${x + (i * w) / n} 260 L${x + ((i + 1) * w) / n} 260 L${x + ((i + 1) * w) / n} 330 Q${x + ((i + 0.5) * w) / n} 360 ${x + (i * w) / n} 330 Z`} fill={i % 2 ? a : b} stroke={K} strokeWidth={4} strokeLinejoin="round" />
			))}
		</g>
	);
};
export const Market: React.FC = () => (
	<Svg>
		<Sky />
		<Cloud x={200} y={80} s={1.4} />
		<Cloud x={1300} y={60} />
		<rect y={600} width={1920} height={480} fill="#E2C59A" />
		<rect y={860} width={1920} height={220} fill="#D4AE78" />
		{[[0, 180], [260, 140], [1700, 220]].map(([x, h], i) => (
			<rect key={i} x={x} y={600 - h} width={240} height={h} fill="#C9B79C" stroke={K} strokeWidth={S} />
		))}
		<Awning x={-40} w={560} a="#E2574C" b="#FFFFFF" />
		<Awning x={560} w={560} a="#F4C430" b="#3E8E5E" />
		<Awning x={1220} w={620} a="#3E6FB0" b="#FFFFFF" />
		<rect x={20} y={560} width={460} height={60} fill="#E8762D" stroke={K} strokeWidth={4} />
		{[60, 150, 240, 330].map((x) => (
			<circle key={x} cx={x + 30} cy={540} r={34} fill={['#E2574C', '#F4C430', '#6FA86A', '#E8762D'][(x / 90) | 0]} stroke={K} strokeWidth={4} />
		))}
		<rect x={600} y={540} width={480} height={80} fill="#F7EEDC" stroke={K} strokeWidth={4} />
		{[620, 720, 820, 920].map((x, i) => (
			<rect key={x} x={x} y={430} width={70} height={100} fill={['#7E5FA8', '#2E7D4F', '#E3708F', '#F4C430'][i]} stroke={K} strokeWidth={4} />
		))}
		{[1280, 1380, 1480, 1580, 1680].map((x, i) => (
			<g key={x}>
				<path d={`M${x + 25} 340 L${x + 25} 400`} stroke={K} strokeWidth={3} />
				<path d={`M${x + 10} 410 Q${x + 25} 384 ${x + 40} 410`} stroke={K} strokeWidth={4} fill="none" />
				<rect x={x} y={408} width={50} height={40} rx={7} fill={['#E3708F', '#F4C430', '#2E7D4F', '#7E5FA8', '#E2574C'][i]} stroke={K} strokeWidth={4} />
			</g>
		))}
	</Svg>
);
export const MarketFront: React.FC = () => (
	<Svg>
		<rect x={1300} y={770} width={460} height={140} fill="#A8744A" stroke={K} strokeWidth={S} />
		<rect x={1290} y={750} width={480} height={30} fill="#C99A55" stroke={K} strokeWidth={S} />
		<g transform="translate(1330,690)">
			<path d="M16 20 Q34 -8 52 20" stroke={K} strokeWidth={6} fill="none" />
			<rect x={0} y={18} width={70} height={48} rx={9} fill="#E3708F" stroke={K} strokeWidth={4} />
			<rect x={28} y={32} width={14} height={9} rx={2} fill="#F4D35E" stroke={K} strokeWidth={2} />
		</g>
		<g transform="translate(1440,700)">
			<path d="M12 16 Q28 -6 44 16" stroke={K} strokeWidth={6} fill="none" />
			<rect x={0} y={14} width={56} height={42} rx={8} fill="#F4C430" stroke={K} strokeWidth={4} />
		</g>
	</Svg>
);

// ── SHOE SHOP ──
const Shoe: React.FC<{x: number; y: number; c: string; heel?: boolean}> = ({x, y, c, heel}) =>
	heel ? (
		<path transform={`translate(${x},${y})`} d="M0 40 L10 6 Q40 20 70 28 L76 40 Z M8 40 L4 56" fill={c} stroke={K} strokeWidth={4} strokeLinejoin="round" />
	) : (
		<path transform={`translate(${x},${y})`} d="M0 40 Q2 14 24 12 Q34 26 60 26 Q78 28 80 40 Z" fill={c} stroke={K} strokeWidth={4} strokeLinejoin="round" />
	);
export const Shoes: React.FC = () => {
	const cs = ['#E2574C', '#7E5FA8', '#F4C430', '#2E7D4F', '#E3708F', '#3E6FB0', '#1E1A1A', '#E8762D'];
	return (
		<Svg>
			<rect width={1920} height={1080} fill="#F6E2E8" />
			<rect y={920} width={1920} height={160} fill="#D8D2C8" />
			<path d="M0 920 L1920 920" stroke={K} strokeWidth={S} />
			{[260, 420, 580].map((y) => (
				<g key={y}>
					<rect x={80} y={y + 60} width={1760} height={18} fill="#C99A55" stroke={K} strokeWidth={4} />
					{Array.from({length: 14}).map((_, i) => (
						<Shoe key={i} x={110 + i * 124} y={y} c={cs[(i * 3 + y / 20) % cs.length]} heel={(i + y / 160) % 3 === 0} />
					))}
				</g>
			))}
			<rect x={660} y={90} width={600} height={110} rx={14} fill="#E3708F" stroke={K} strokeWidth={S} />
			<text x={960} y={166} textAnchor="middle" fontFamily="Fredoka, Arial Rounded MT Bold, sans-serif" fontSize={62} fontWeight={700} fill="#fff" stroke={K} strokeWidth={3} paintOrder="stroke">
				SHOE PALACE
			</text>
		</Svg>
	);
};

// ── CHURCH (with the pastor's new car) ──
export const Church: React.FC<{glow?: number}> = ({glow = 0}) => (
	<Svg>
		<Sky c="#A9DBF5" />
		<Cloud x={240} y={90} />
		<Cloud x={1500} y={130} s={1.2} />
		{glow > 0 && (
			<g opacity={glow}>
				{Array.from({length: 14}).map((_, i) => {
					const a = (i / 14) * Math.PI * 2;
					return <path key={i} d={`M1350 330 L${1350 + Math.cos(a) * 900} ${330 + Math.sin(a) * 900} L${1350 + Math.cos(a + 0.12) * 900} ${330 + Math.sin(a + 0.12) * 900} Z`} fill="#FFF3B0" />;
				})}
			</g>
		)}
		<rect y={760} width={1920} height={320} fill="#7CBF6A" />
		<rect y={880} width={1920} height={200} fill="#C9C3B8" />
		<path d="M0 880 L1920 880" stroke={K} strokeWidth={S} />
		<rect x={1050} y={360} width={600} height={420} fill="#FBF6EC" stroke={K} strokeWidth={S} />
		<path d="M1020 380 L1350 170 L1680 380 Z" fill="#C0392B" stroke={K} strokeWidth={S} strokeLinejoin="round" />
		<rect x={1300} y={110} width={100} height={120} fill="#FBF6EC" stroke={K} strokeWidth={S} />
		<path d="M1350 40 L1350 110 M1325 66 L1375 66" stroke="#F4C430" strokeWidth={12} strokeLinecap="round" />
		<path d="M1290 780 L1290 620 Q1350 560 1410 620 L1410 780 Z" fill="#8A5A3C" stroke={K} strokeWidth={S} />
		{[1110, 1520].map((x) => (
			<path key={x} d={`M${x} 560 L${x} 470 Q${x + 35} 430 ${x + 70} 470 L${x + 70} 560 Z`} fill="#9ED3F0" stroke={K} strokeWidth={S} />
		))}
		<text x={1350} y={355} textAnchor="middle" fontFamily="Fredoka, Arial Rounded MT Bold, sans-serif" fontSize={34} fontWeight={700} fill={K}>
			GRACE CHAPEL
		</text>
		{/* the pastor's shiny new car */}
		<g transform="translate(180,640)">
			<path d="M20 200 L20 130 Q30 100 80 96 L180 40 Q220 24 330 24 Q420 24 470 90 L560 100 Q620 110 620 150 L620 200 Z" fill="#D62828" stroke={K} strokeWidth={S} strokeLinejoin="round" />
			<path d="M200 56 Q230 44 300 44 L300 96 L150 96 Z M320 44 Q400 44 440 96 L320 96 Z" fill="#BEE3F5" stroke={K} strokeWidth={4} strokeLinejoin="round" />
			<circle cx={150} cy={205} r={48} fill="#1E1A1A" stroke={K} strokeWidth={S} />
			<circle cx={150} cy={205} r={20} fill="#C9C3B8" />
			<circle cx={490} cy={205} r={48} fill="#1E1A1A" stroke={K} strokeWidth={S} />
			<circle cx={490} cy={205} r={20} fill="#C9C3B8" />
			<path d="M60 120 L140 110" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
			<path d="M580 18 l10 -20 l10 20 l20 10 l-20 10 l-10 20 l-10 -20 l-20 -10 Z" fill="#FFF3B0" stroke={K} strokeWidth={3} />
		</g>
		<path d="M1700 880 L1700 600 M1900 880 L1900 600" stroke="#5A5F6B" strokeWidth={14} />
		{[1720, 1760, 1800, 1840, 1880].map((x) => (
			<path key={x} d={`M${x} 880 L${x} 640`} stroke="#5A5F6B" strokeWidth={6} />
		))}
	</Svg>
);

// ── STREET WALK (leaving church) ──
export const Walk: React.FC = () => (
	<Svg>
		<Sky c="#B5E0F5" />
		<Cloud x={500} y={100} s={1.3} />
		{[[0, 360, '#E8C07A'], [300, 460, '#D9867A'], [620, 300, '#9FC2A8'], [1200, 420, '#C9B0D8'], [1540, 340, '#E8C07A']].map(([x, h, c]: any, i) => (
			<g key={i}>
				<rect x={x} y={860 - h} width={300} height={h} fill={c} stroke={K} strokeWidth={S} />
				{[0, 1, 2].map((r) => [0, 1, 2].map((cc) => <rect key={`${r}${cc}`} x={x + 40 + cc * 85} y={860 - h + 40 + r * 90} width={46} height={56} fill="#FBF6EC" stroke={K} strokeWidth={3} />))}
			</g>
		))}
		<path d="M940 560 L1060 470 L1180 560 Z" fill="#C0392B" stroke={K} strokeWidth={4} />
		<rect x={960} y={560} width={200} height={300} fill="#FBF6EC" stroke={K} strokeWidth={4} />
		<path d="M1060 420 L1060 470 M1045 436 L1075 436" stroke="#F4C430" strokeWidth={7} />
		<rect y={860} width={1920} height={220} fill="#C9C3B8" />
		<path d="M0 860 L1920 860" stroke={K} strokeWidth={S} />
		{[0, 240, 480, 720, 960, 1200, 1440, 1680].map((x) => (
			<path key={x} d={`M${x} 860 L${x + 120} 1080`} stroke="#B3ADA2" strokeWidth={4} />
		))}
	</Svg>
);

// ── ELECTRONICS SHOP (with a sad ceiling fan) ──
export const Electronics: React.FC<{frame: number}> = ({frame}) => {
	const spin = (frame * 7) % 360;
	const wob = Math.sin(frame / 6) * 6;
	return (
		<Svg>
			<rect width={1920} height={1080} fill="#DDE6F0" />
			<rect y={920} width={1920} height={160} fill="#AEB8C6" />
			<path d="M0 920 L1920 920" stroke={K} strokeWidth={S} />
			{[340, 600].map((y) => (
				<g key={y}>
					<rect x={60} y={y + 150} width={1800} height={18} fill="#8E96A3" stroke={K} strokeWidth={4} />
					{[100, 400, 1300, 1600].map((x, i) => (
						<g key={x}>
							<rect x={x} y={y} width={220} height={146} rx={8} fill="#1E1A1A" stroke={K} strokeWidth={4} />
							<rect x={x + 12} y={y + 12} width={196} height={118} fill={['#3E6FB0', '#E8762D', '#6FA86A', '#7E5FA8'][(i + y / 260) % 4]} />
						</g>
					))}
				</g>
			))}
			<rect x={720} y={760} width={140} height={160} rx={10} fill="#F7EEDC" stroke={K} strokeWidth={S} />
			<rect x={1060} y={720} width={150} height={200} rx={10} fill="#F7EEDC" stroke={K} strokeWidth={S} />
			<rect x={1080} y={740} width={110} height={70} fill="#C9C3B8" stroke={K} strokeWidth={3} />
			<rect x={700} y={90} width={520} height={100} rx={12} fill="#2C3247" stroke={K} strokeWidth={S} />
			<text x={960} y={160} textAnchor="middle" fontFamily="Fredoka, Arial Rounded MT Bold, sans-serif" fontSize={54} fontWeight={700} fill="#F4D35E">
				MEGA ELECTRONICS
			</text>
			<g transform={`translate(560,0) rotate(${wob} 0 230)`}>
				<path d="M0 0 L0 200" stroke={K} strokeWidth={10} />
				<ellipse cx={0} cy={220} rx={34} ry={22} fill="#F7EEDC" stroke={K} strokeWidth={S} />
				<g transform={`translate(0,226) scale(1,0.28) rotate(${spin})`}>
					{[0, 120, 240].map((a) => (
						<path key={a} transform={`rotate(${a})`} d="M10 -14 L230 -26 Q250 0 230 26 L10 14 Z" fill="#C99A55" stroke={K} strokeWidth={8} />
					))}
				</g>
			</g>
		</Svg>
	);
};

// ── ROAD (with an optional passing car) ──
export const Road: React.FC<{carX?: number}> = ({carX}) => (
	<Svg>
		<Sky c="#F7C98B" />
		<circle cx={1600} cy={200} r={90} fill="#F4D35E" stroke={K} strokeWidth={S} />
		{[[100, 260], [380, 320], [700, 220], [1100, 300], [1450, 240]].map(([x, h], i) => (
			<rect key={i} x={x} y={560 - h} width={260} height={h} fill="#C79A7A" stroke={K} strokeWidth={4} opacity={0.8} />
		))}
		<rect y={560} width={1920} height={300} fill="#4A4F5C" />
		<path d="M0 560 L1920 560" stroke={K} strokeWidth={S} />
		{Array.from({length: 10}).map((_, i) => (
			<rect key={i} x={i * 220 + 30} y={700} width={120} height={16} fill="#F4D35E" />
		))}
		<rect y={860} width={1920} height={220} fill="#C9C3B8" />
		<path d="M0 860 L1920 860" stroke={K} strokeWidth={S} />
		{carX !== undefined && (
			<g transform={`translate(${carX},560)`}>
				<path d="M0 180 L0 110 Q10 84 60 80 L170 26 Q210 12 320 12 Q410 12 460 74 L560 84 Q620 94 620 130 L620 180 Z" fill="#1E1A1A" stroke={K} strokeWidth={S} strokeLinejoin="round" />
				<path d="M190 40 Q220 30 300 30 L300 80 L140 80 Z M320 30 Q390 30 430 80 L320 80 Z" fill="#BEE3F5" stroke={K} strokeWidth={4} />
				<path d="M20 120 L600 120" stroke="#F4D35E" strokeWidth={6} />
				<circle cx={140} cy={186} r={46} fill="#1E1A1A" stroke="#888" strokeWidth={6} />
				<circle cx={480} cy={186} r={46} fill="#1E1A1A" stroke="#888" strokeWidth={6} />
			</g>
		)}
	</Svg>
);
