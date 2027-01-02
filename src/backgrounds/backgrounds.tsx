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
export const Home: React.FC<{lamp?: boolean}> = ({lamp = true}) => (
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
		{lamp && (
			<g>
				<path d="M260 900 L260 640" stroke={K} strokeWidth={8} />
				<path d="M200 640 L320 640 L290 540 L230 540 Z" fill="#F4D35E" stroke={K} strokeWidth={S} strokeLinejoin="round" />
			</g>
		)}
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

// ── KITCHEN: six upper cupboards whose doors swing open (doors[i]: 0 shut → 1 open), fridge, table ──
// Cupboard i spans x = 520 + i*150 … +140, y = 170 … 400. Fridge at x 1580–1840.
export const Kitchen: React.FC<{doors?: number[]; fridge?: number}> = ({doors = [0, 0, 0, 0, 0, 0], fridge = 0}) => {
	const items = ['#F4D35E', '#9EC9F0', '#E3708F', '#6FCF7A', '#F08A24', '#B9A3D8'];
	return (
		<Svg>
			<rect width={1920} height={1080} fill="#DCEBE1" />
			<rect x={480} y={420} width={1060} height={220} fill="#F2F5F0" />
			{Array.from({length: 18}).map((_, i) => <path key={i} d={`M${480 + i * 60} 420 L${480 + i * 60} 640`} stroke="#D3DCD6" strokeWidth={3} />)}
			<path d="M480 530 L1540 530" stroke="#D3DCD6" strokeWidth={3} />
			<rect y={900} width={1920} height={180} fill="#B98A5E" />
			<rect y={884} width={1920} height={18} fill="#A07548" stroke={K} strokeWidth={S} />
			{/* window + wedding photo */}
			<rect x={110} y={170} width={260} height={220} fill="#9ED3F0" stroke={K} strokeWidth={S} />
			<path d="M240 170 L240 390 M110 280 L370 280" stroke="#fff" strokeWidth={10} />
			<rect x={110} y={170} width={260} height={220} fill="none" stroke={K} strokeWidth={S} />
			<rect x={150} y={450} width={170} height={140} fill="#fff" stroke="#C99A55" strokeWidth={12} />
			<circle cx={205} cy={505} r={22} fill="#E2A46C" stroke={K} strokeWidth={3} />
			<path d="M184 500 L178 484 L192 488 L190 474 L204 482 L210 470 L218 482 L228 478 L226 492 L232 498 Q220 486 206 488 Z" fill="#4A2E1E" stroke={K} strokeWidth={2} />
			<circle cx={262} cy={507} r={20} fill="#F0C9A4" stroke={K} strokeWidth={3} />
			<path d="M242 505 Q240 482 262 482 Q284 482 282 505 L280 498 L244 498 Z" fill="#2A1E1A" />
			<text x={235} y={575} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={22} fill="#7A5A2E">♥ 9 years</text>
			{/* upper cupboards */}
			{doors.map((o, i) => {
				const x = 520 + i * 150;
				const w = 140 * (1 - 0.82 * Math.min(1, Math.max(0, o)));
				return (
					<g key={i}>
						<rect x={x} y={170} width={140} height={230} rx={6} fill="#5E4434" stroke={K} strokeWidth={S} />
						<rect x={x + 8} y={285} width={124} height={8} fill="#3F2D22" />
						<rect x={x + 18 + ((i * 13) % 40)} y={235} width={30} height={48} rx={4} fill={items[i]} stroke={K} strokeWidth={3} />
						<rect x={x + 66 + ((i * 7) % 30)} y={248} width={36} height={35} rx={4} fill="#F7EEDC" stroke={K} strokeWidth={3} />
						<rect x={x + 20} y={345} width={44} height={46} rx={4} fill={items[(i + 3) % 6]} stroke={K} strokeWidth={3} />
						<rect x={x + 76} y={352} width={40} height={39} rx={20} fill="#F7EEDC" stroke={K} strokeWidth={3} />
						<path d={`M${x} 170 L${x + w} ${170 - (1 - w / 140) * 14} L${x + w} ${400 + (1 - w / 140) * 14} L${x} 400 Z`} fill="#E07A52" stroke={K} strokeWidth={S} strokeLinejoin="round" />
						<rect x={x + w - 22 * (w / 140) - 6} y={262} width={10} height={36} rx={5} fill="#F4D35E" stroke={K} strokeWidth={2} opacity={w > 30 ? 1 : 0} />
					</g>
				);
			})}
			{/* counter + lower cabinets */}
			<rect x={470} y={630} width={1080} height={34} rx={6} fill="#6C7A89" stroke={K} strokeWidth={S} />
			<rect x={490} y={664} width={1040} height={222} fill="#E9E2D4" stroke={K} strokeWidth={S} />
			{[0, 1, 2, 3].map((i) => <rect key={i} x={506 + i * 256} y={684} width={240} height={184} rx={6} fill="#F2ECDF" stroke={K} strokeWidth={4} />)}
			{[0, 1, 2, 3].map((i) => <rect key={i} x={606 + i * 256} y={700} width={40} height={10} rx={5} fill="#9AA3B2" stroke={K} strokeWidth={2} />)}
			<rect x={1440} y={560} width={70} height={70} rx={10} fill="#E3708F" stroke={K} strokeWidth={4} />
			<path d="M1510 575 Q1532 590 1510 612" stroke={K} strokeWidth={5} fill="none" />
			<path d="M1455 560 L1495 560 L1488 540 L1462 540 Z" fill="#2C3247" stroke={K} strokeWidth={3} />
			{/* fridge */}
			<rect x={1580} y={330} width={260} height={556} rx={20} fill={fridge > 0.05 ? '#FFF6C8' : '#E8EEF4'} stroke={K} strokeWidth={S} />
			{fridge > 0.05 && (
				<g>
					<path d="M1600 470 L1820 470 M1600 610 L1820 610 M1600 750 L1820 750" stroke="#C9CED6" strokeWidth={6} />
					<rect x={1620} y={400} width={50} height={70} rx={6} fill="#F08A24" stroke={K} strokeWidth={3} />
					<rect x={1700} y={420} width={80} height={50} rx={6} fill="#6FCF7A" stroke={K} strokeWidth={3} />
					<rect x={1630} y={545} width={140} height={65} rx={30} fill="#E2574C" stroke={K} strokeWidth={3} />
					<rect x={1640} y={680} width={40} height={70} rx={6} fill="#9EC9F0" stroke={K} strokeWidth={3} />
					<path d="M1600 340 L1820 340" stroke="#fff" strokeWidth={10} opacity={0.8} />
				</g>
			)}
			<path d={`M1580 330 L${1580 + 260 * (1 - fridge)} ${330 - fridge * 30} L${1580 + 260 * (1 - fridge)} ${886 + fridge * 30} L1580 886 Z`} fill="#F2F6FA" stroke={K} strokeWidth={S} strokeLinejoin="round" />
			<rect x={1580 + 260 * (1 - fridge) - 40} y={460} width={14} height={120} rx={7} fill="#9AA3B2" stroke={K} strokeWidth={3} opacity={fridge < 0.7 ? 1 : 0} />
			<path d={`M1580 560 L${1580 + 260 * (1 - fridge)} 560`} stroke={K} strokeWidth={4} opacity={fridge < 0.7 ? 1 : 0} />
		</Svg>
	);
};

// ── PASSAGE: cut-away house. Corridor on the left, parlour on the right, dividing wall at x 900–930 ──
export const Passage: React.FC = () => (
	<Svg>
		<rect width={915} height={1080} fill="#C9B0D8" />
		{Array.from({length: 8}).map((_, i) => <path key={i} d={`M${50 + i * 115} 0 L${50 + i * 115} 884`} stroke="#BBA0CC" strokeWidth={22} />)}
		<rect x={915} width={1005} height={1080} fill="#EFE3CC" />
		<rect y={900} width={915} height={180} fill="#8F6B4A" />
		<rect x={915} y={900} width={1005} height={180} fill="#B98A5E" />
		<path d="M0 892 L1920 892" stroke={K} strokeWidth={14} />
		{/* corridor: a door, a photo, a shoe rack */}
		<rect x={110} y={330} width={250} height={556} fill="#8A5A3C" stroke={K} strokeWidth={S} />
		<rect x={140} y={365} width={190} height={210} fill="#7A4D32" stroke={K} strokeWidth={4} />
		<rect x={140} y={620} width={190} height={220} fill="#7A4D32" stroke={K} strokeWidth={4} />
		<circle cx={336} cy={600} r={12} fill="#F4D35E" stroke={K} strokeWidth={4} />
		<rect x={470} y={310} width={190} height={150} fill="#fff" stroke="#C99A55" strokeWidth={12} />
		{[['#B9A3D8', 505], ['#4C9A3C', 545], ['#F08A24', 585], ['#F27BA6', 622]].map(([c, x]: any, i) => (
			<g key={x}><rect x={x - 15} y={402 + (i === 3 ? 14 : 0)} width={30} height={46} rx={8} fill={c} stroke={K} strokeWidth={3} /><circle cx={x} cy={386 + (i === 3 ? 14 : 0)} r={15} fill="#B97A4E" stroke={K} strokeWidth={3} /></g>
		))}
		{/* parlour: window, armchair, small table */}
		<rect x={1010} y={230} width={230} height={210} fill="#2C3E6B" stroke={K} strokeWidth={S} />
		<circle cx={1175} cy={295} r={28} fill="#FFF3B0" stroke={K} strokeWidth={4} />
		<path d="M1125 230 L1125 440 M1010 335 L1240 335" stroke="#fff" strokeWidth={9} />
		<path d="M985 210 L1040 210 L1020 460 L985 460 Z M1265 210 L1210 210 L1230 460 L1265 460 Z" fill="#E2574C" stroke={K} strokeWidth={4} />
		<rect x={1560} y={540} width={300} height={270} rx={40} fill="#2F4E8C" stroke={K} strokeWidth={S} />
		<rect x={1540} y={700} width={340} height={150} rx={26} fill="#3A5DA0" stroke={K} strokeWidth={S} />
		<path d="M1575 850 L1575 890 M1845 850 L1845 890" stroke={K} strokeWidth={14} />
		<path d="M1380 0 L1380 120" stroke={K} strokeWidth={6} />
		<path d="M1310 180 L1450 180 L1415 115 L1345 115 Z" fill="#F4D35E" stroke={K} strokeWidth={S} strokeLinejoin="round" />
		{/* dividing wall */}
		<rect x={898} y={-10} width={34} height={910} fill="#F7EEDC" stroke={K} strokeWidth={S} />
	</Svg>
);

// ── BEDROOM: the bunk bed Tobi and Ada share ──
export const Bedroom: React.FC = () => (
	<Svg>
		<rect width={1920} height={1080} fill="#9FC2D8" />
		<rect y={900} width={1920} height={180} fill="#A97B55" />
		<rect y={884} width={1920} height={18} fill="#E8E0D0" stroke={K} strokeWidth={S} />
		<ellipse cx={980} cy={990} rx={520} ry={62} fill="#E2574C" stroke={K} strokeWidth={S} />
		<ellipse cx={980} cy={990} rx={430} ry={44} fill="none" stroke="#F4D35E" strokeWidth={8} />
		{/* bunk bed */}
		<path d="M70 200 L70 890 M620 200 L620 890" stroke={K} strokeWidth={34} strokeLinecap="round" />
		<path d="M70 200 L70 890 M620 200 L620 890" stroke="#8A5A3C" strokeWidth={24} strokeLinecap="round" />
		{[[330, '#F27BA6', '#D45A88'], [660, '#F08A24', '#C96A10']].map(([y, a, b]: any) => (
			<g key={y}>
				<rect x={60} y={y + 60} width={572} height={44} fill="#8A5A3C" stroke={K} strokeWidth={S} />
				<rect x={84} y={y} width={524} height={62} rx={16} fill="#fff" stroke={K} strokeWidth={S} />
				<rect x={96} y={y - 38} width={130} height={62} rx={24} fill="#FBF6EC" stroke={K} strokeWidth={S} />
				<path d={`M240 ${y - 8} Q420 ${y - 34} 610 ${y - 4} L610 ${y + 66} L240 ${y + 66} Z`} fill={a} stroke={K} strokeWidth={S} strokeLinejoin="round" />
				<path d={`M330 ${y - 16} L330 ${y + 62} M430 ${y - 20} L430 ${y + 62} M530 ${y - 14} L530 ${y + 62}`} stroke={b} strokeWidth={8} />
			</g>
		))}
		<path d="M520 890 L520 400 M590 890 L590 400 M520 500 L590 500 M520 600 L590 600 M520 700 L590 700 M520 800 L590 800" stroke={K} strokeWidth={12} strokeLinecap="round" />
		{/* window, poster, desk */}
		<rect x={820} y={190} width={260} height={210} fill="#2C3E6B" stroke={K} strokeWidth={S} />
		<circle cx={1010} cy={255} r={30} fill="#FFF3B0" stroke={K} strokeWidth={4} />
		<path d="M950 190 L950 400 M820 295 L1080 295" stroke="#fff" strokeWidth={10} />
		<rect x={1250} y={170} width={200} height={260} fill="#F4D35E" stroke={K} strokeWidth={S} transform="rotate(3 1350 300)" />
		<circle cx={1350} cy={270} r={60} fill="#F08A24" stroke={K} strokeWidth={S} />
		<path d="M1290 270 L1410 270 M1350 210 L1350 330 M1306 230 Q1350 270 1306 312 M1394 230 Q1350 270 1394 312" stroke={K} strokeWidth={4} fill="none" />
		<text x={1350} y={392} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={36} fill={K} transform="rotate(3 1350 300)">HOOPS</text>
		<rect x={1500} y={640} width={360} height={26} fill="#C99A55" stroke={K} strokeWidth={S} />
		<path d="M1530 666 L1530 890 M1830 666 L1830 890" stroke={K} strokeWidth={18} />
		{['#E2574C', '#2E7D4F', '#7E5FA8'].map((c, i) => <rect key={c} x={1540 + i * 6} y={612 - i * 28} width={130} height={28} fill={c} stroke={K} strokeWidth={4} />)}
		<path d="M1770 640 L1770 570" stroke={K} strokeWidth={10} />
		<path d="M1715 570 L1825 570 L1800 500 L1740 500 Z" fill="#F4D35E" stroke={K} strokeWidth={S} strokeLinejoin="round" />
	</Svg>
);

// ── COMPOUND: front of the house, with the gate on the right ──
export const Compound: React.FC = () => (
	<Svg>
		<Sky />
		<Cloud x={1130} y={80} s={1.2} />
		<Cloud x={1600} y={150} />
		{/* neighbour's roof and tree over the wall */}
		<path d="M1230 470 L1400 350 L1570 470 Z" fill="#C79A7A" stroke={K} strokeWidth={S} strokeLinejoin="round" />
		<path d="M1040 480 L1040 380" stroke={K} strokeWidth={22} />
		<path d="M940 400 Q930 300 1010 300 Q1040 230 1090 300 Q1170 300 1140 400 Z" fill="#6FA86A" stroke={K} strokeWidth={S} strokeLinejoin="round" />
		{/* fence and gate */}
		<rect x={860} y={460} width={1080} height={420} fill="#E8C9A0" stroke={K} strokeWidth={S} />
		<rect x={860} y={440} width={1080} height={30} fill="#C99A55" stroke={K} strokeWidth={S} />
		<rect x={1440} y={400} width={420} height={480} fill="#2C3E6B" stroke={K} strokeWidth={S} />
		<path d="M1650 400 L1650 880" stroke={K} strokeWidth={S} />
		{[1480, 1530, 1580, 1690, 1740, 1790].map((x) => <path key={x} d={`M${x + 15} 440 L${x + 15} 840`} stroke="#4A5F96" strokeWidth={14} />)}
		{/* house */}
		<path d="M-40 170 L420 30 L930 170 Z" fill="#C0392B" stroke={K} strokeWidth={S} strokeLinejoin="round" />
		<rect x={-20} y={170} width={890} height={710} fill="#F6E3B8" stroke={K} strokeWidth={S} />
		<rect x={360} y={360} width={250} height={520} fill="#8A5A3C" stroke={K} strokeWidth={S} />
		<rect x={388} y={392} width={194} height={200} fill="#7A4D32" stroke={K} strokeWidth={4} />
		<circle cx={584} cy={640} r={12} fill="#F4D35E" stroke={K} strokeWidth={4} />
		{[70, 670].map((x) => <g key={x}><rect x={x} y={330} width={170} height={190} fill="#9ED3F0" stroke={K} strokeWidth={S} /><path d={`M${x + 85} 330 L${x + 85} 520 M${x} 425 L${x + 170} 425`} stroke="#fff" strokeWidth={9} /></g>)}
		{/* ground */}
		<rect y={880} width={1920} height={200} fill="#D9C4A0" />
		<path d="M0 880 L1920 880" stroke={K} strokeWidth={S} />
		<path d="M120 960 L260 960 M700 1020 L860 1020 M1340 1000 L1500 1000" stroke="#C4AC84" strokeWidth={8} strokeLinecap="round" />
	</Svg>
);

// ── STUDY: Cee's work-from-home corner. Desk front is drawn separately (StudyDesk) so it hides legs. ──
export const Study: React.FC = () => (
	<Svg>
		<rect width={1920} height={1080} fill="#F3D9B1" />
		{Array.from({length: 10}).map((_, i) => <path key={i} d={`M${i * 200 + 100} 0 L${i * 200 + 100} 884`} stroke="#EBCB9C" strokeWidth={40} />)}
		<rect y={900} width={1920} height={180} fill="#9C7450" />
		<rect y={884} width={1920} height={18} fill="#E8E0D0" stroke={K} strokeWidth={S} />
		{/* bookshelf */}
		<rect x={90} y={200} width={330} height={690} fill="#8A5A3C" stroke={K} strokeWidth={S} />
		{[0, 1, 2, 3].map((r) => (
			<g key={r}>
				<rect x={110} y={225 + r * 165} width={290} height={140} fill="#6E4630" stroke={K} strokeWidth={4} />
				{['#E2574C', '#4C9A3C', '#F4D35E', '#3E6FB0', '#B9A3D8', '#F08A24'].slice(0, 4 + (r % 3)).map((c, i) => (
					<rect key={i} x={122 + i * 44} y={255 + r * 165 + ((i * 17 + r * 7) % 25)} width={36} height={110 - ((i * 17 + r * 7) % 25)} fill={c} stroke={K} strokeWidth={3} />
				))}
			</g>
		))}
		{/* window */}
		<rect x={1390} y={170} width={380} height={300} fill="#9ED3F0" stroke={K} strokeWidth={S} />
		<Cloud x={1450} y={230} s={0.9} />
		<path d="M1580 170 L1580 470 M1390 320 L1770 320" stroke="#fff" strokeWidth={12} />
		<rect x={1390} y={170} width={380} height={300} fill="none" stroke={K} strokeWidth={S} />
		{/* wall clock + certificate */}
		<circle cx={760} cy={230} r={70} fill="#fff" stroke={K} strokeWidth={S} />
		<path d="M760 230 L760 180 M760 230 L795 245" stroke={K} strokeWidth={7} strokeLinecap="round" />
		<rect x={980} y={170} width={230} height={170} fill="#FFFDF4" stroke="#C99A55" strokeWidth={12} />
		<path d="M1020 215 L1170 215 M1020 250 L1150 250 M1020 285 L1110 285" stroke="#C9C3B8" strokeWidth={8} strokeLinecap="round" />
		<circle cx={1160} cy={295} r={18} fill="#E2574C" stroke={K} strokeWidth={3} />
	</Svg>
);

// A pink daisy in a clay pot, bottom centre at (x, y).
export const PotFlower: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#F27BA6'}) => (
	<g transform={`translate(${x},${y}) scale(${s})`}>
		<path d="M0 -110 L0 -250" stroke={K} strokeWidth={20} strokeLinecap="round" /><path d="M0 -110 L0 -250" stroke="#4C9A3C" strokeWidth={11} strokeLinecap="round" />
		<path d="M0 -140 Q-70 -210 -100 -160 Q-60 -120 0 -140 Z M0 -165 Q70 -235 100 -185 Q60 -145 0 -165 Z" fill="#6FA86A" stroke={K} strokeWidth={5} strokeLinejoin="round" />
		{Array.from({length: 9}).map((_, i) => <ellipse key={i} cx={0} cy={-46} rx={21} ry={36} fill={c} stroke={K} strokeWidth={5} transform={`translate(0,-290) rotate(${i * 40})`} />)}
		<circle cx={0} cy={-290} r={30} fill="#F4D35E" stroke={K} strokeWidth={5} />
		<path d="M-70 -110 L70 -110 L50 0 L-50 0 Z" fill="#C8693C" stroke={K} strokeWidth={5} strokeLinejoin="round" />
		<rect x={-80} y={-128} width={160} height={30} rx={6} fill="#D97B4A" stroke={K} strokeWidth={5} />
	</g>
);

// ── BALCONY: evening over the estate, with Jean's flower pots ──
export const Balcony: React.FC = () => (
	<Svg>
		<Sky c="#6A5A9C" />
		<rect y={420} width={1920} height={260} fill="#E8875A" />
		<rect y={330} width={1920} height={90} fill="#A8688F" />
		<circle cx={1500} cy={170} r={70} fill="#FFF3C4" stroke={K} strokeWidth={S} />
		{[[430, 90], [700, 170], [980, 80], [1240, 210], [1760, 110]].map(([x, y]) => <path key={x} d={`M${x} ${y - 12} L${x} ${y + 12} M${x - 12} ${y} L${x + 12} ${y}`} stroke="#FFF3C4" strokeWidth={5} strokeLinecap="round" />)}
		{[[420, 380, 260, '#5B4A73'], [660, 300, 230, '#6B5686'], [880, 440, 300, '#5B4A73'], [1170, 350, 240, '#6B5686'], [1400, 420, 300, '#5B4A73'], [1690, 320, 260, '#6B5686']].map(([x, y, w, c]: any, i) => (
			<g key={i}>
				<rect x={x} y={y} width={w} height={600} fill={c} stroke={K} strokeWidth={S} />
				{[0, 1, 2, 3].map((r) => [0, 1, 2].map((k) => <rect key={r + '-' + k} x={x + 30 + k * ((w - 60) / 3) + 6} y={y + 34 + r * 76} width={36} height={42} fill={(r * 3 + k + i) % 3 ? '#F4D35E' : '#3A3150'} stroke={K} strokeWidth={3} />))}
			</g>
		))}
		{/* railing */}
		{Array.from({length: 26}).map((_, i) => <rect key={i} x={350 + i * 62} y={660} width={14} height={230} fill="#F7EEDC" stroke={K} strokeWidth={3} />)}
		<rect x={320} y={640} width={1620} height={28} fill="#F7EEDC" stroke={K} strokeWidth={S} />
		<rect y={884} width={1920} height={200} fill="#B9A08A" stroke={K} strokeWidth={S} />
		<path d="M0 960 L1920 960 M260 884 L200 1080 M620 884 L590 1080 M980 884 L980 1080 M1340 884 L1370 1080 M1700 884 L1760 1080" stroke="#9A8270" strokeWidth={4} />
		{/* wall and door */}
		<rect x={-10} y={-10} width={340} height={900} fill="#EFE3CC" stroke={K} strokeWidth={S} />
		<rect x={60} y={260} width={210} height={626} fill="#8A5A3C" stroke={K} strokeWidth={S} />
		<rect x={86} y={290} width={158} height={280} fill="#F9E3A2" stroke={K} strokeWidth={S} />
		<circle cx={244} cy={620} r={12} fill="#F4D35E" stroke={K} strokeWidth={4} />
		<PotFlower x={960} y={915} s={0.75} c="#F4A24C" />
		<PotFlower x={1560} y={915} s={0.95} />
		<PotFlower x={1770} y={915} s={0.75} c="#B9A3D8" />
	</Svg>
);

// ── COUPLE'S BEDROOM: a double bed seen from its foot. `Blanket` goes in front of the sleepers. ──
export const CoupleBedroom: React.FC = () => (
	<Svg>
		<rect width={1920} height={1080} fill="#C9D3EA" />
		<rect y={900} width={1920} height={180} fill="#B98A5E" />
		<rect y={884} width={1920} height={18} fill="#A9B5D0" stroke={K} strokeWidth={S} />
		<rect x={120} y={150} width={270} height={300} fill="#2C3E6B" stroke={K} strokeWidth={S} />
		<path d="M290 215 A45 45 0 1 0 320 290 A36 36 0 1 1 290 215 Z" fill="#FFF3C4" stroke={K} strokeWidth={4} />
		<path d="M90 130 L190 130 Q180 300 110 470 L90 470 Z M420 130 L320 130 Q330 300 400 470 L420 470 Z" fill="#E3708F" stroke={K} strokeWidth={S} strokeLinejoin="round" />
		<rect x={80} y={118} width={350} height={20} rx={8} fill="#8A5A3C" stroke={K} strokeWidth={4} />
		<rect x={1540} y={170} width={210} height={170} fill="#fff" stroke="#C99A55" strokeWidth={14} />
		<path d="M1645 300 Q1590 260 1600 230 Q1620 205 1645 235 Q1670 205 1690 230 Q1700 260 1645 300 Z" fill="#E2574C" stroke={K} strokeWidth={4} />
		<path d="M480 900 L480 440 Q960 330 1440 440 L1440 900 Z" fill="#8A5A3C" stroke={K} strokeWidth={S} />
		<path d="M520 900 L520 474 Q960 374 1400 474 L1400 900 Z" fill="#A06B48" stroke={K} strokeWidth={4} />
		<rect x={570} y={560} width={370} height={180} rx={50} fill="#fff" stroke={K} strokeWidth={S} />
		<rect x={980} y={560} width={370} height={180} rx={50} fill="#fff" stroke={K} strokeWidth={S} />
		{[250, 1500].map((x) => (
			<g key={x}>
				<rect x={x} y={700} width={180} height={195} rx={6} fill="#8A5A3C" stroke={K} strokeWidth={S} />
				<path d={`M${x + 14} 790 L${x + 166} 790`} stroke={K} strokeWidth={4} />
				<path d={`M${x + 90} 700 L${x + 90} 640`} stroke={K} strokeWidth={8} />
				<path d={`M${x + 40} 640 L${x + 140} 640 L${x + 118} 560 L${x + 62} 560 Z`} fill="#F4D35E" stroke={K} strokeWidth={S} strokeLinejoin="round" />
			</g>
		))}
	</Svg>
);
export const Blanket: React.FC = () => (
	<Svg>
		<path d="M470 740 Q600 700 760 728 Q960 752 1160 722 Q1320 700 1450 740 L1470 960 L450 960 Z" fill="#4E8FB8" stroke={K} strokeWidth={S} strokeLinejoin="round" />
		<path d="M470 740 Q600 700 760 728 Q960 752 1160 722 Q1320 700 1450 740 L1454 790 Q1320 752 1160 774 Q960 802 760 780 Q600 752 466 790 Z" fill="#F7EEDC" stroke={K} strokeWidth={S} strokeLinejoin="round" />
		{[560, 760, 960, 1160, 1360].map((x) => <circle key={x} cx={x} cy={870} r={24} fill="#F4D35E" stroke={K} strokeWidth={4} />)}
		<path d="M440 1080 L440 950 L1480 950 L1480 1080" fill="#8A5A3C" stroke={K} strokeWidth={S} />
	</Svg>
);

// ── DRESSING CORNER: Jean's big wardrobe on the right (doors 0 shut → 1 burst open). Door opening spans x 1120–1620, y 190–880. ──
export const DressingCorner: React.FC<{open?: number}> = ({open = 0}) => (
	<Svg>
		<rect width={1920} height={1080} fill="#F4CFC0" />
		{Array.from({length: 12}).map((_, i) => <circle key={i} cx={70 + i * 165} cy={i % 2 ? 130 : 210} r={13} fill="#EDBBA8" />)}
		<rect y={900} width={1920} height={180} fill="#A97B55" />
		<rect y={884} width={1920} height={18} fill="#FBF6EC" stroke={K} strokeWidth={S} />
		<ellipse cx={620} cy={985} rx={500} ry={56} fill="#7E5FA8" stroke={K} strokeWidth={S} />
		<ellipse cx={620} cy={985} rx={420} ry={40} fill="none" stroke="#F4D35E" strokeWidth={7} />
		{/* mirror */}
		<ellipse cx={210} cy={450} rx={120} ry={200} fill="#C99A55" stroke={K} strokeWidth={S} />
		<ellipse cx={210} cy={450} rx={96} ry={174} fill="#CFEAF5" stroke={K} strokeWidth={4} />
		<path d="M160 400 L220 320 M170 470 L260 350" stroke="#fff" strokeWidth={12} strokeLinecap="round" />
		<path d="M210 650 L210 880 M130 886 L290 886" stroke={K} strokeWidth={16} strokeLinecap="round" />
		{/* wardrobe */}
		<rect x={1090} y={150} width={560} height={742} rx={10} fill="#6B8FA8" stroke={K} strokeWidth={S} />
		<path d="M1070 160 L1670 160 L1640 112 L1100 112 Z" fill="#82A7C0" stroke={K} strokeWidth={S} strokeLinejoin="round" />
		<rect x={1120} y={190} width={500} height={690} fill="#33465A" stroke={K} strokeWidth={S} />
		{[0, 1].map((d) => {
			const w = 250 * (1 - 1.5 * open), x0 = d ? 1620 : 1120, x1 = d ? 1620 - w : 1120 + w, k = 26 * open;
			return <g key={d}><path d={`M${x0} 190 L${x1} ${190 - k} L${x1} ${880 + k} L${x0} 880 Z`} fill="#82A7C0" stroke={K} strokeWidth={S} strokeLinejoin="round" />{open < 0.3 && <><rect x={d ? 1395 : 1145} y={225} width={200} height={280} fill="none" stroke="#6B8FA8" strokeWidth={8} /><rect x={d ? 1395 : 1145} y={560} width={200} height={280} fill="none" stroke="#6B8FA8" strokeWidth={8} /><circle cx={d ? 1388 : 1352} cy={535} r={11} fill="#F4D35E" stroke={K} strokeWidth={4} /></>}</g>;
		})}
	</Svg>
);

// ── DINING ROOM at night. `DiningTable` goes in front of the characters; its top edge is at y = 730. ──
export const Dining: React.FC<{t?: number; fireworks?: boolean}> = ({t = 0, fireworks = true}) => (
	<Svg>
		<rect width={1920} height={1080} fill="#8DB79C" />
		<rect y={620} width={1920} height={264} fill="#F7EEDC" stroke={K} strokeWidth={S} />
		{Array.from({length: 13}).map((_, i) => <path key={i} d={`M${i * 150 + 60} 624 L${i * 150 + 60} 884`} stroke="#E3D7BD" strokeWidth={6} />)}
		<rect y={884} width={1920} height={200} fill="#8F6B4A" stroke={K} strokeWidth={S} />
		{/* window with fireworks */}
		<rect x={700} y={120} width={520} height={370} fill="#232B52" stroke={K} strokeWidth={S} />
		{fireworks && [[800, 230, '#F4D35E', 0], [1090, 210, '#F27BA6', 0.9], [950, 330, '#8FE0EA', 1.7]].map(([x, y, c, o]: any) => {
			const p = ((t + o) / 2.6) % 1, r = 74 * Math.min(1, p * 2.2);
			return p < 0.75 ? <g key={x} opacity={p < 0.5 ? 1 : 1 - (p - 0.5) * 4}>{Array.from({length: 10}).map((_, i) => { const a = (i / 10) * Math.PI * 2; return <path key={i} d={`M${x + Math.cos(a) * r * 0.5} ${y + Math.sin(a) * r * 0.5} L${x + Math.cos(a) * r} ${y + Math.sin(a) * r}`} stroke={c} strokeWidth={8} strokeLinecap="round" />; })}</g> : null;
		})}
		<path d="M702 440 L780 440 L780 400 L850 400 L850 450 L960 450 L960 410 L1050 410 L1050 440 L1130 440 L1130 420 L1218 420 L1218 488 L702 488 Z" fill="#141935" />
		<path d="M960 120 L960 490 M700 300 L1220 300" stroke="#fff" strokeWidth={12} />
		<rect x={700} y={120} width={520} height={370} fill="none" stroke={K} strokeWidth={S} />
		<rect x={680} y={486} width={560} height={26} rx={6} fill="#fff" stroke={K} strokeWidth={S} />
		{/* plates on the wall, cabinet */}
		{[[330, 250], [470, 340], [310, 430]].map(([x, y]) => <g key={y}><circle cx={x} cy={y} r={58} fill="#fff" stroke={K} strokeWidth={S} /><circle cx={x} cy={y} r={36} fill="none" stroke="#3E6FB0" strokeWidth={7} /></g>)}
		<rect x={1480} y={230} width={300} height={660} fill="#A06B48" stroke={K} strokeWidth={S} />
		{[0, 1, 2].map((r) => <g key={r}><rect x={1505} y={255 + r * 150} width={250} height={130} fill="#6E4630" stroke={K} strokeWidth={4} />{[0, 1, 2].map((c) => <rect key={c} x={1525 + c * 76} y={325 + r * 150} width={56} height={56} rx={12} fill={['#F4D35E', '#F7EEDC', '#E2574C'][(r + c) % 3]} stroke={K} strokeWidth={4} />)}</g>)}
	</Svg>
);
export const DiningTable: React.FC = () => (
	<Svg>
		<path d="M440 780 L440 1080 M1480 780 L1480 1080" stroke={K} strokeWidth={46} /><path d="M440 780 L440 1080 M1480 780 L1480 1080" stroke="#8A5A3C" strokeWidth={36} />
		<path d="M380 775 L1540 775 L1540 880 Q1467 920 1395 880 Q1322 920 1250 880 Q1177 920 1105 880 Q1032 920 960 880 Q887 920 815 880 Q742 920 670 880 Q597 920 525 880 Q452 920 380 880 Z" fill="#E2574C" stroke={K} strokeWidth={S} strokeLinejoin="round" />
		<path d="M420 730 L1500 730 L1545 780 L375 780 Z" fill="#F0776C" stroke={K} strokeWidth={S} strokeLinejoin="round" />
		{Array.from({length: 8}).map((_, i) => <circle key={i} cx={452 + i * 145} cy={835} r={17} fill="#FFFDF4" />)}
	</Svg>
);

// ── STORE ROOM: dark, yams and sacks on shelves, one bulb. Used as the interrogation room. ──
export const StoreRoom: React.FC = () => (
	<Svg>
		<rect width={1920} height={1080} fill="#4A4560" />
		{[0, 1, 2, 3, 4, 5].map((r) => Array.from({length: 11}).map((_, i) => <rect key={r + '-' + i} x={i * 190 - (r % 2) * 95} y={r * 150} width={182} height={142} fill={(r * 3 + i) % 4 ? '#514B69' : '#57506F'} />))}
		<rect y={884} width={1920} height={200} fill="#2F2A40" stroke={K} strokeWidth={S} />
		{/* shelves */}
		{[330, 560].map((y, r) => (
			<g key={y}>
				<rect x={60} y={y} width={440} height={20} fill="#6E4630" stroke={K} strokeWidth={4} />
				{[0, 1, 2, 3].map((i) => (i + r) % 2
					? <rect key={i} x={84 + i * 104} y={y - 92} width={78} height={92} rx={10} fill={['#8C6A4A', '#5E7F92', '#9A5548', '#6D7F4F'][i]} stroke={K} strokeWidth={4} />
					: <path key={i} d={`M${92 + i * 104} ${y} Q${78 + i * 104} ${y - 110} ${124 + i * 104} ${y - 118} Q${166 + i * 104} ${y - 110} ${154 + i * 104} ${y} Z`} fill="#8A6547" stroke={K} strokeWidth={4} />)}
			</g>
		))}
		{/* sacks of rice */}
		{[[1600, 0], [1730, 0], [1665, -170]].map(([x, dy], i) => <g key={i} transform={`translate(${x},${890 + dy})`}><path d="M0 0 Q-16 -90 10 -160 L4 -184 L126 -184 L120 -160 Q146 -90 130 0 Z" fill="#B9A98C" stroke={K} strokeWidth={S} strokeLinejoin="round" /><text x={65} y={-66} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={34} fill="#7A3B33">RICE</text></g>)}
		<path d="M1440 130 L1570 40 M1440 70 L1620 20" stroke="#6E688A" strokeWidth={3} />
	</Svg>
);

// ── DETECTIVE WALL: a big cork board in the passage. Board inside spans x 590–1330, y 110–560. ──
export const BoardWall: React.FC = () => (
	<Svg>
		<rect width={1920} height={1080} fill="#A9C9C4" />
		{Array.from({length: 16}).map((_, i) => <path key={i} d={`M${i * 124 + 40} 0 L${i * 124 + 40} 884`} stroke="#9DBFBA" strokeWidth={20} />)}
		<rect y={900} width={1920} height={180} fill="#B98A5E" />
		<rect y={884} width={1920} height={18} fill="#FBF6EC" stroke={K} strokeWidth={S} />
		<rect x={560} y={80} width={800} height={510} rx={8} fill="#8A5A3C" stroke={K} strokeWidth={S} />
		<rect x={590} y={110} width={740} height={450} fill="#D9AE6B" stroke={K} strokeWidth={4} />
		{Array.from({length: 26}).map((_, i) => <circle key={i} cx={610 + ((i * 173) % 700)} cy={128 + ((i * 97) % 415)} r={4} fill="#BF9150" />)}
		<rect x={1570} y={260} width={250} height={628} fill="#8A5A3C" stroke={K} strokeWidth={S} />
		<circle cx={1600} cy={590} r={12} fill="#F4D35E" stroke={K} strokeWidth={4} />
		<rect x={100} y={250} width={210} height={170} fill="#fff" stroke="#C99A55" strokeWidth={12} />
		<path d="M110 410 L170 320 L215 370 L250 335 L300 410 Z" fill="#6FA86A" stroke={K} strokeWidth={4} />
	</Svg>
);

// ── NIGHT TINT: lay over any indoor place (behind the characters) to make it 2 a.m. Moonlight falls from the kitchen window. ──
export const NightTint: React.FC = () => (
	<Svg>
		<rect width={1920} height={1080} fill="#1B2350" opacity={0.66} />
		<rect x={110} y={170} width={260} height={220} fill="#2C3E7B" stroke={K} strokeWidth={S} />
		<path d="M260 225 A42 42 0 1 0 292 296 A34 34 0 1 1 260 225 Z" fill="#FFF3C4" stroke={K} strokeWidth={4} />
		<path d="M240 170 L240 390 M110 280 L370 280" stroke="#8C9ACB" strokeWidth={8} />
		<path d="M110 390 L370 390 L980 1080 L420 1080 Z" fill="#AFC3FF" opacity={0.13} />
	</Svg>
);
