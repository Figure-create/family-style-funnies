// Family Style Funnies — the recurring cast, drawn as SVG.
// Every character takes: pose (arms), expr (face), mouth (0 = closed, up to 1 = wide open while talking),
// look (-1 looks left, 1 looks right) and flip (mirror the whole body).
import React from 'react';

export const K = '#1E1A1A'; // outline colour, used everywhere
export const OUT = 3; // outline width inside a character

export type Expr = 'neutral' | 'happy' | 'smug' | 'sad' | 'annoyed' | 'shocked' | 'confused' | 'sweet' | 'angry' | 'tired' | 'asleep';

type Props = {pose?: string; expr?: Expr; mouth?: number; look?: number; flip?: boolean; height: number; extra?: string};

const Arm: React.FC<{d: string; color: string; w?: number}> = ({d, color, w = 16}) => (
	<>
		<path d={d} stroke={K} strokeWidth={w + 6} strokeLinecap="round" strokeLinejoin="round" fill="none" />
		<path d={d} stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
	</>
);
const Hand: React.FC<{x: number; y: number; skin: string; r?: number}> = ({x, y, skin, r = 10}) => (
	<circle cx={x} cy={y} r={r} fill={skin} stroke={K} strokeWidth={OUT} />
);
const end = (d: string): [number, number] => {
	const n = d.trim().split(/[ML ]+/).filter(Boolean).map(Number);
	return [n[n.length - 2], n[n.length - 1]];
};

// A mouth: open oval while talking, otherwise a shape that fits the expression.
const Mouth: React.FC<{cx: number; cy: number; w: number; open: number; expr: Expr; dark: string}> = ({cx, cy, w, open, expr, dark}) => {
	if (open > 0.05) {
		return <ellipse cx={cx} cy={cy + 2} rx={w * (0.55 + open * 0.2)} ry={2 + open * w * 0.6} fill={dark} stroke={K} strokeWidth={2.5} />;
	}
	const h = w * 0.9;
	switch (expr) {
		case 'happy':
		case 'sweet':
			return <path d={`M${cx - h} ${cy - 2} Q${cx} ${cy + h} ${cx + h} ${cy - 2}`} fill={dark} stroke={K} strokeWidth={2.5} strokeLinejoin="round" />;
		case 'smug':
			return <path d={`M${cx - h} ${cy + 2} Q${cx + 2} ${cy + 4} ${cx + h} ${cy - 5}`} fill="none" stroke={K} strokeWidth={3} strokeLinecap="round" />;
		case 'sad':
		case 'tired':
			return <path d={`M${cx - h * 0.8} ${cy + 5} Q${cx} ${cy - 3} ${cx + h * 0.8} ${cy + 5}`} fill="none" stroke={K} strokeWidth={3} strokeLinecap="round" />;
		case 'shocked':
			return <ellipse cx={cx} cy={cy + 6} rx={w * 0.5} ry={w * 0.8} fill={dark} stroke={K} strokeWidth={2.5} />;
		case 'confused':
			return <path d={`M${cx - h} ${cy + 2} Q${cx - h / 2} ${cy - 3} ${cx} ${cy + 2} Q${cx + h / 2} ${cy + 7} ${cx + h} ${cy}`} fill="none" stroke={K} strokeWidth={3} strokeLinecap="round" />;
		case 'angry':
			return <path d={`M${cx - h} ${cy + 4} L${cx + h} ${cy + 4}`} stroke={K} strokeWidth={4} strokeLinecap="round" />;
		default:
			return <path d={`M${cx - h * 0.7} ${cy + 1} Q${cx} ${cy + 5} ${cx + h * 0.7} ${cy + 1}`} fill="none" stroke={K} strokeWidth={3} strokeLinecap="round" />;
	}
};

// Brows for any face. lx/rx are the eye centres.
const Brows: React.FC<{lx: number; rx: number; y: number; expr: Expr; color: string; w?: number}> = ({lx, rx, y, expr, color, w = 8}) => {
	const s = {stroke: color, strokeWidth: 4.5, strokeLinecap: 'round' as const, fill: 'none'};
	switch (expr) {
		case 'annoyed':
		case 'angry':
			return <path d={`M${lx - w} ${y - 4} L${lx + w} ${y + 3} M${rx + w} ${y - 4} L${rx - w} ${y + 3}`} {...s} />;
		case 'sad':
		case 'tired':
			return <path d={`M${lx - w} ${y + 3} L${lx + w} ${y - 4} M${rx + w} ${y + 3} L${rx - w} ${y - 4}`} {...s} />;
		case 'shocked':
			return <path d={`M${lx - w} ${y - 8} Q${lx} ${y - 14} ${lx + w} ${y - 8} M${rx - w} ${y - 8} Q${rx} ${y - 14} ${rx + w} ${y - 8}`} {...s} />;
		case 'smug':
		case 'confused':
			return <path d={`M${lx - w} ${y} Q${lx} ${y - 3} ${lx + w} ${y} M${rx - w} ${y - 9} Q${rx} ${y - 15} ${rx + w} ${y - 9}`} {...s} />;
		default:
			return null;
	}
};

const wrap = (vbW: number, vbH: number, height: number, flip: boolean | undefined, children: React.ReactNode) => (
	<svg viewBox={`0 0 ${vbW} ${vbH}`} width={(height * vbW) / vbH} height={height} style={{overflow: 'visible', transform: flip ? 'scaleX(-1)' : undefined}}>
		{children}
	</svg>
);

// ─────────────────────────── JEAN (wife) ───────────────────────────
// Straight black bob with bangs, sleepy eyes, lilac sweater, dark leggings.
const J = {skin: '#F0C9A4', hair: '#2A1E1A', top: '#B9A3D8', top2: '#9B85BD', legs: '#44434D', mouth: '#6B1E1E'};
export const Jean: React.FC<Props & {shoes?: 'slippers' | 'flats'}> = ({pose = 'down', expr = 'neutral', mouth = 0, look = 0, flip, height, shoes = 'flats'}) => {
	const L = 'M74 134 ', R = 'M126 134 ';
	const arms: Record<string, [string, string]> = {
		down: [L + 'L56 214', R + 'L144 214'],
		point: [L + 'L56 214', R + 'L170 120 L200 92'],
		hip: [L + 'L56 214', R + 'L154 172 L128 200'],
		chest: [L + 'L56 214', R + 'L140 192 L108 160'],
		phone: [L + 'L56 214', R + 'L146 196 L124 152'],
		stop: [L + 'L56 214', R + 'L168 160 L178 118'],
		up: [L + 'L44 80 L36 34', R + 'L156 80 L164 34'],
		bag: [L + 'L86 198', R + 'L114 198'],
		present: [L + 'L40 170 L14 150', R + 'L160 170 L186 150'],
		crossed: [L + 'L124 186', R + 'L76 186'],
		sleepwalk: [L + 'L116 166 L172 158', R + 'L164 152 L206 134'],
		offer: [L + 'L56 214', R + 'L166 156 L208 130'],
	};
	const [la, ra] = arms[pose] || arms.down;
	const [lx, ly] = end(la), [rx, ry] = end(ra);
	const px = look * 2.5;
	const eyes =
		expr === 'asleep' ? (
			<path d="M79 86 Q87 95 95 86 M105 86 Q113 95 121 86 M82 92 L79 96 M118 92 L121 96" stroke={K} strokeWidth={3.5} fill="none" strokeLinecap="round" />
		) : expr === 'happy' || expr === 'sweet' ? (
			<path d="M80 90 Q87 82 94 90 M106 90 Q113 82 120 90" stroke={K} strokeWidth={3.5} fill="none" strokeLinecap="round" />
		) : expr === 'shocked' || expr === 'confused' ? (
			<>
				<ellipse cx={87} cy={88} rx={9} ry={10} fill="#fff" stroke={K} strokeWidth={2.5} />
				<ellipse cx={113} cy={88} rx={9} ry={10} fill="#fff" stroke={K} strokeWidth={2.5} />
				<circle cx={88 + px} cy={89} r={3.5} fill={K} />
				<circle cx={112 + px} cy={89} r={3.5} fill={K} />
			</>
		) : (
			<>
				<ellipse cx={87} cy={88} rx={8} ry={6} fill="#fff" stroke={K} strokeWidth={2.5} />
				<ellipse cx={113} cy={88} rx={8} ry={6} fill="#fff" stroke={K} strokeWidth={2.5} />
				<circle cx={88 + px} cy={90} r={3.5} fill={K} />
				<circle cx={112 + px} cy={90} r={3.5} fill={K} />
				<path d="M78 86 Q87 80 96 86 M104 86 Q113 80 122 86" stroke={K} strokeWidth={3.5} fill="none" strokeLinecap="round" />
			</>
		);
	return wrap(
		200,
		400,
		height,
		flip,
		<>
			<ellipse cx={100} cy={392} rx={58} ry={8} fill="#000" opacity={0.15} />
			<path d="M58 72 Q58 30 100 28 Q142 30 142 72 L146 126 L54 126 Z" fill={J.hair} stroke={K} strokeWidth={OUT} strokeLinejoin="round" />
			<path d="M86 258 L86 366 M114 258 L114 366" stroke={K} strokeWidth={18} strokeLinecap="round" />
			<path d="M86 258 L86 366 M114 258 L114 366" stroke={J.legs} strokeWidth={12} strokeLinecap="round" />
			{shoes === 'slippers' ? (
				<>
					<ellipse cx={82} cy={378} rx={20} ry={11} fill="#fff" stroke={K} strokeWidth={OUT} />
					<ellipse cx={118} cy={378} rx={20} ry={11} fill="#fff" stroke={K} strokeWidth={OUT} />
				</>
			) : (
				<path d="M66 370 L96 370 L96 384 L64 384 Z M104 370 L134 370 L136 384 L104 384 Z" fill="#7E5FA8" stroke={K} strokeWidth={OUT} strokeLinejoin="round" />
			)}
			<rect x={92} y={108} width={16} height={20} fill={J.skin} stroke={K} strokeWidth={OUT} />
			<path d="M66 126 Q100 116 134 126 L142 268 Q100 276 58 268 Z" fill={J.top} stroke={K} strokeWidth={OUT} strokeLinejoin="round" />
			<path d="M84 122 Q100 134 116 122" stroke={J.top2} strokeWidth={5} fill="none" />
			<path d="M60 258 Q100 266 140 258" stroke={J.top2} strokeWidth={4} fill="none" />
			{pose === 'bag' && <Handbag x={70} y={170} />}
			<Arm d={la} color={J.top} />
			<Arm d={ra} color={J.top} />
			{pose === 'phone' && <rect x={110} y={128} width={26} height={42} rx={5} fill="#2C3247" stroke={K} strokeWidth={OUT} />}
			<Hand x={lx} y={ly} skin={J.skin} />
			<Hand x={rx} y={ry} skin={J.skin} r={pose === 'stop' ? 13 : 10} />
			<ellipse cx={100} cy={82} rx={34} ry={38} fill={J.skin} stroke={K} strokeWidth={OUT} />
			<path d="M64 80 Q60 38 100 38 Q140 38 136 80 L134 68 L66 68 Z" fill={J.hair} stroke={K} strokeWidth={OUT} strokeLinejoin="round" />
			{eyes}
			<Brows lx={87} rx={113} y={75} expr={expr} color={J.hair} />
			<path d="M100 94 Q103 99 99 100" stroke={K} strokeWidth={2} fill="none" strokeLinecap="round" />
			<circle cx={76} cy={100} r={5} fill="#E8A0A0" opacity={expr === 'sweet' ? 0.9 : 0.5} />
			<circle cx={124} cy={100} r={5} fill="#E8A0A0" opacity={expr === 'sweet' ? 0.9 : 0.5} />
			<Mouth cx={100} cy={106} w={8} open={mouth} expr={expr} dark={J.mouth} />
		</>,
	);
};

// ─────────────────────────── CEE (husband) ───────────────────────────
// Messy spiky dark-brown hair, big round eyes, green hoodie with white strings, jeans, white sneakers.
const C = {skin: '#E2A46C', hair: '#4A2E1E', hood: '#4C9A3C', hood2: '#3F8A33', jeans: '#3F6FB0', mouth: '#6B1E1E'};
export const Cee: React.FC<Props> = ({pose = 'down', expr = 'neutral', mouth = 0, look = 0, flip, height}) => {
	const L = 'M72 140 ', R = 'M148 140 ';
	const arms: Record<string, [string, string]> = {
		down: [L + 'L58 262', R + 'L162 262'],
		cheer: [L + 'L30 90 L14 60', R + 'L190 90 L206 60'],
		facepalm: [L + 'L58 262', R + 'L150 210 L128 98'],
		shrug: [L + 'L44 222 L18 196', R + 'L176 222 L202 196'],
		plead: [L + 'L84 216 L106 188', R + 'L136 216 L114 188'],
		phone: [L + 'L58 262', R + 'L176 214 L150 186'],
		angry: [L + 'L36 80 L30 36', R + 'L184 80 L190 36'],
		point: [L + 'L58 262', R + 'L190 120 L214 96'],
		hug: [L + 'L30 200 L-30 190', R + 'L190 200 L250 190'],
		tea: [L + 'L58 262', R + 'L176 214 L150 186'],
		note: [L + 'L84 216 L100 186', R + 'L136 216 L120 186'],
	};
	const [la, ra] = arms[pose] || arms.down;
	const [lx, ly] = end(la), [rx, ry] = end(ra);
	const px = look * 3;
	const pr = expr === 'shocked' ? 3 : 4.5;
	const eyes =
		expr === 'happy' || expr === 'sweet' ? (
			<path d="M85 90 Q96 78 107 90 M113 90 Q124 78 135 90" stroke={K} strokeWidth={4} fill="none" strokeLinecap="round" />
		) : (
			<>
				<ellipse cx={96} cy={88} rx={11} ry={13} fill="#fff" stroke={K} strokeWidth={OUT} />
				<ellipse cx={124} cy={88} rx={11} ry={13} fill="#fff" stroke={K} strokeWidth={OUT} />
				<circle cx={97 + px} cy={90} r={pr} fill={K} />
				<circle cx={123 + px} cy={90} r={pr} fill={K} />
				{expr === 'tired' && <path d="M84 84 L108 84 M112 84 L136 84" stroke={K} strokeWidth={3.5} strokeLinecap="round" />}
			</>
		);
	return wrap(
		260,
		440,
		height,
		flip,
		<g transform="translate(20,0)">
			<ellipse cx={110} cy={432} rx={70} ry={8} fill="#000" opacity={0.15} />
			<path d="M72 286 L148 286 L146 410 L116 410 L110 320 L104 410 L74 410 Z" fill={C.jeans} stroke={K} strokeWidth={OUT} strokeLinejoin="round" />
			<path d="M64 406 L108 406 L110 428 L60 428 Z M112 406 L156 406 L160 428 L110 428 Z" fill="#fff" stroke={K} strokeWidth={OUT} strokeLinejoin="round" />
			<ellipse cx={110} cy={130} rx={36} ry={14} fill={C.hood2} stroke={K} strokeWidth={OUT} />
			<path d="M68 132 Q110 120 152 132 L158 296 L62 296 Z" fill={C.hood} stroke={K} strokeWidth={OUT} strokeLinejoin="round" />
			<rect x={62} y={282} width={96} height={14} fill={C.hood2} stroke={K} strokeWidth={OUT} />
			<path d="M82 236 L138 236 L144 270 L76 270 Z" fill="none" stroke={C.hood2} strokeWidth={3} />
			<path d="M100 136 L98 196 M120 136 L122 196" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
			<Arm d={la} color={C.hood} w={18} />
			<Arm d={ra} color={C.hood} w={18} />
			{pose === 'phone' && <rect x={136} y={158} width={28} height={44} rx={5} fill="#2C3247" stroke={K} strokeWidth={OUT} />}
			{pose === 'tea' && (
				<g>
					<path d="M140 150 Q134 136 140 124 M154 150 Q148 136 154 124" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
					<path d="M132 158 L170 158 L166 196 L136 196 Z" fill="#F7EEDC" stroke={K} strokeWidth={OUT} strokeLinejoin="round" />
					<path d="M170 166 Q182 174 168 186" stroke={K} strokeWidth={4} fill="none" />
				</g>
			)}
			{pose === 'note' && <rect x={86} y={150} width={48} height={40} fill="#FFFDF4" stroke={K} strokeWidth={2.5} transform="rotate(-4 110 170)" />}
			<Hand x={lx} y={ly} skin={C.skin} />
			{pose !== 'facepalm' && <Hand x={rx} y={ry} skin={C.skin} />}
			<circle cx={72} cy={88} r={9} fill={C.skin} stroke={K} strokeWidth={OUT} />
			<circle cx={148} cy={88} r={9} fill={C.skin} stroke={K} strokeWidth={OUT} />
			<ellipse cx={110} cy={84} rx={38} ry={40} fill={C.skin} stroke={K} strokeWidth={OUT} />
			<path d="M70 78 L58 62 L74 62 L66 42 L86 50 L88 28 L104 42 L114 22 L124 42 L140 28 L138 50 L158 46 L148 64 L160 74 L146 72 Q138 58 122 58 Q110 66 96 58 Q80 62 76 80 Z" fill={C.hair} stroke={K} strokeWidth={OUT} strokeLinejoin="round" />
			{eyes}
			<Brows lx={96} rx={124} y={70} expr={expr} color={C.hair} w={10} />
			<path d="M110 96 Q116 104 108 106" stroke={K} strokeWidth={2.5} fill="none" strokeLinecap="round" />
			<Mouth cx={110} cy={113} w={10} open={mouth} expr={expr} dark={C.mouth} />
			{pose === 'facepalm' && <Hand x={128} y={92} skin={C.skin} r={16} />}
			{expr === 'tired' && <path d="M150 56 Q156 66 150 70 Q144 66 150 56 Z" fill="#9EC9F0" stroke={K} strokeWidth={2} />}
		</g>,
	);
};

// ─────────────────────────── TRADER (market woman) ───────────────────────────
const T = {skin: '#8D5A3B', gele: '#E8762D', gele2: '#C95A16', wrap: '#2E7D4F', wrap2: '#F4C430', apron: '#F7EEDC', mouth: '#4A1414'};
export const Trader: React.FC<Props> = ({pose = 'down', expr = 'happy', mouth = 0, look = 0, flip, height}) => {
	const L = 'M70 140 ', R = 'M150 140 ';
	const arms: Record<string, [string, string]> = {
		down: [L + 'L54 230', R + 'L166 230'],
		offer: [L + 'L54 230', R + 'L190 190 L214 176'],
		chest: [L + 'L54 230', R + 'L150 210 L116 180'],
	};
	const [la, ra] = arms[pose] || arms.down;
	const [lx, ly] = end(la), [rx, ry] = end(ra);
	const px = look * 2.5;
	return wrap(
		220,
		400,
		height,
		flip,
		<>
			<ellipse cx={110} cy={392} rx={66} ry={8} fill="#000" opacity={0.15} />
			<path d="M64 136 Q110 124 156 136 L170 382 L50 382 Z" fill={T.wrap} stroke={K} strokeWidth={OUT} strokeLinejoin="round" />
			<path d="M58 200 L162 200 M55 250 L165 250 M52 300 L168 300 M51 345 L169 345" stroke={T.wrap2} strokeWidth={8} />
			<path d="M78 200 Q110 196 142 200 L148 330 Q110 338 72 330 Z" fill={T.apron} stroke={K} strokeWidth={OUT} />
			<rect x={92} y={262} width={36} height={28} rx={4} fill="#C99A55" stroke={K} strokeWidth={OUT} />
			<Arm d={la} color={T.wrap} w={18} />
			<Arm d={ra} color={T.wrap} w={18} />
			<Hand x={lx} y={ly} skin={T.skin} r={11} />
			<Hand x={rx} y={ry} skin={T.skin} r={11} />
			<rect x={100} y={112} width={20} height={22} fill={T.skin} stroke={K} strokeWidth={OUT} />
			<ellipse cx={110} cy={88} rx={36} ry={38} fill={T.skin} stroke={K} strokeWidth={OUT} />
			<path d="M66 70 Q60 18 110 14 Q166 10 160 64 Q172 40 186 46 Q170 70 150 70 Q130 52 110 54 Q88 52 70 72 Q48 56 40 34 Q62 40 66 70 Z" fill={T.gele} stroke={K} strokeWidth={OUT} strokeLinejoin="round" />
			<path d="M76 48 Q110 28 146 46" stroke={T.gele2} strokeWidth={5} fill="none" />
			{expr === 'happy' ? (
				<path d="M88 92 Q96 84 104 92 M116 92 Q124 84 132 92" stroke={K} strokeWidth={3.5} fill="none" strokeLinecap="round" />
			) : (
				<>
					<ellipse cx={96} cy={90} rx={8} ry={8} fill="#fff" stroke={K} strokeWidth={2.5} />
					<ellipse cx={124} cy={90} rx={8} ry={8} fill="#fff" stroke={K} strokeWidth={2.5} />
					<circle cx={97 + px} cy={91} r={3.5} fill={K} />
					<circle cx={123 + px} cy={91} r={3.5} fill={K} />
				</>
			)}
			<Brows lx={96} rx={124} y={78} expr={expr} color="#2A1A10" />
			<circle cx={70} cy={100} r={5} fill="#F4D35E" stroke={K} strokeWidth={2} />
			<circle cx={150} cy={100} r={5} fill="#F4D35E" stroke={K} strokeWidth={2} />
			<Mouth cx={110} cy={110} w={9} open={mouth} expr={expr} dark={T.mouth} />
		</>,
	);
};

// ─────────────────────────── GATEMAN (Mister Bayo) ───────────────────────────
const G = {skin: '#6B4226', cap: '#2C3E6B', shirt: '#C8B27A', shirt2: '#A8925A', trousers: '#3A3F4A', mouth: '#3A0E0E'};
export const Gateman: React.FC<Props> = ({pose = 'down', expr = 'happy', mouth = 0, look = 0, flip, height}) => {
	const L = 'M74 140 ', R = 'M156 140 ';
	const arms: Record<string, [string, string]> = {
		down: [L + 'L60 262', R + 'L170 262'],
		salute: [L + 'L60 262', R + 'L196 112 L150 62'],
		point: [L + 'L60 262', R + 'L200 130 L226 104'],
	};
	const [la, ra] = arms[pose] || arms.down;
	const [lx, ly] = end(la), [rx, ry] = end(ra);
	const px = look * 2.5;
	return wrap(
		240,
		430,
		height,
		flip,
		<>
			<ellipse cx={115} cy={422} rx={70} ry={8} fill="#000" opacity={0.15} />
			<path d="M78 290 L152 290 L150 404 L120 404 L115 320 L110 404 L80 404 Z" fill={G.trousers} stroke={K} strokeWidth={OUT} strokeLinejoin="round" />
			<path d="M72 400 L112 400 L114 418 L68 418 Z M118 400 L158 400 L162 418 L116 418 Z" fill="#1E1A1A" stroke={K} strokeWidth={OUT} />
			<rect x={105} y={112} width={20} height={24} fill={G.skin} stroke={K} strokeWidth={OUT} />
			<path d="M72 136 Q115 124 158 136 L164 296 L66 296 Z" fill={G.shirt} stroke={K} strokeWidth={OUT} strokeLinejoin="round" />
			<path d="M115 136 L115 296 M84 176 L104 176 L104 196 L84 196 Z M126 176 L146 176 L146 196 L126 196 Z" stroke={G.shirt2} strokeWidth={3} fill="none" />
			<rect x={66} y={278} width={98} height={12} fill="#5A3B28" stroke={K} strokeWidth={OUT} />
			<Arm d={la} color={G.shirt} w={18} />
			<Arm d={ra} color={G.shirt} w={18} />
			<Hand x={lx} y={ly} skin={G.skin} />
			<Hand x={rx} y={ry} skin={G.skin} />
			<circle cx={77} cy={92} r={9} fill={G.skin} stroke={K} strokeWidth={OUT} />
			<circle cx={153} cy={92} r={9} fill={G.skin} stroke={K} strokeWidth={OUT} />
			<ellipse cx={115} cy={88} rx={38} ry={40} fill={G.skin} stroke={K} strokeWidth={OUT} />
			<path d="M74 66 Q76 32 115 30 Q154 32 156 66 Z" fill={G.cap} stroke={K} strokeWidth={OUT} strokeLinejoin="round" />
			<path d="M70 66 L176 66 Q170 78 150 76 L74 74 Z" fill="#1E2A4A" stroke={K} strokeWidth={OUT} strokeLinejoin="round" />
			<circle cx={115} cy={48} r={7} fill="#F4D35E" stroke={K} strokeWidth={2} />
			{expr === 'happy' ? (
				<path d="M92 92 Q100 84 108 92 M122 92 Q130 84 138 92" stroke={K} strokeWidth={3.5} fill="none" strokeLinecap="round" />
			) : (
				<>
					<ellipse cx={100} cy={90} rx={8} ry={8} fill="#fff" stroke={K} strokeWidth={2.5} />
					<ellipse cx={130} cy={90} rx={8} ry={8} fill="#fff" stroke={K} strokeWidth={2.5} />
					<circle cx={101 + px} cy={91} r={3.5} fill={K} />
					<circle cx={129 + px} cy={91} r={3.5} fill={K} />
				</>
			)}
			<Brows lx={100} rx={130} y={80} expr={expr} color="#C8C2B8" />
			<path d="M92 106 Q115 98 138 106 Q126 114 115 108 Q104 114 92 106 Z" fill="#D8D2C8" stroke={K} strokeWidth={2.5} strokeLinejoin="round" />
			<Mouth cx={115} cy={117} w={9} open={mouth} expr={expr} dark={G.mouth} />
		</>,
	);
};

// ─────────────────────────── PROPS ───────────────────────────
export const Handbag: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x},${y}) scale(${s})`}>
		<path d="M14 18 Q30 -8 46 18" stroke={K} strokeWidth={5} fill="none" />
		<path d="M14 18 Q30 -8 46 18" stroke="#C9A227" strokeWidth={3} fill="none" />
		<rect x={0} y={16} width={60} height={42} rx={8} fill="#E3708F" stroke={K} strokeWidth={OUT} />
		<rect x={24} y={28} width={12} height={8} rx={2} fill="#F4D35E" stroke={K} strokeWidth={2} />
	</g>
);

// ─────────────────────────── KID HELPERS (siblings) ───────────────────────────
const kidArms = (L: string, R: string, sx: number, sy: number): Record<string, [string, string]> => {
	// sx = shoulder half-width offsets are already in L/R; sy = arm length unit
	const u = sy;
	return {
		down: [L + `l-12 ${u}`, R + `l12 ${u}`],
		point: [L + `l-12 ${u}`, R + `l${u * 0.5} -${u * 0.15} l${u * 0.28} -${u * 0.25}`],
		cheer: [L + `l-${u * 0.4} -${u * 0.55} l-${u * 0.1} -${u * 0.3}`, R + `l${u * 0.4} -${u * 0.55} l${u * 0.1} -${u * 0.3}`],
		shrug: [L + `l-${u * 0.3} ${u * 0.7} l-${u * 0.25} -${u * 0.25}`, R + `l${u * 0.3} ${u * 0.7} l${u * 0.25} -${u * 0.25}`],
		crossed: [L + `l${sx * 1.4} ${u * 0.45}`, R + `l-${sx * 1.4} ${u * 0.45}`],
		hip: [L + `l-12 ${u}`, R + `l${u * 0.3} ${u * 0.35} l-${u * 0.25} ${u * 0.3}`],
		chest: [L + `l-12 ${u}`, R + `l${u * 0.15} ${u * 0.55} l-${u * 0.35} -${u * 0.35}`],
		phone: [L + `l-12 ${u}`, R + `l${u * 0.25} ${u * 0.6} l-${u * 0.2} -${u * 0.4}`],
		plead: [L + `l${u * 0.15} ${u * 0.7} l${u * 0.25} -${u * 0.3}`, R + `l-${u * 0.15} ${u * 0.7} l-${u * 0.25} -${u * 0.3}`],
	};
};
const relEnd = (d: string): [number, number] => {
	const m = d.match(/M(-?[\d.]+) (-?[\d.]+)/)!;
	let x = +m[1], y = +m[2];
	for (const s of d.matchAll(/l(-?[\d.]+) (-?[\d.]+)/g)) { x += +s[1]; y += +s[2]; }
	return [x, y];
};
const RoundEyes: React.FC<{l: number; r: number; y: number; expr: Expr; look: number; size?: number; lashes?: boolean}> = ({l, r, y, expr, look, size = 10, lashes}) => {
	if (expr === 'happy' || expr === 'sweet')
		return <path d={`M${l - size} ${y + 2} Q${l} ${y - size} ${l + size} ${y + 2} M${r - size} ${y + 2} Q${r} ${y - size} ${r + size} ${y + 2}`} stroke={K} strokeWidth={4} fill="none" strokeLinecap="round" />;
	const px = look * 3, pr = expr === 'shocked' ? 3 : 4.5;
	return (
		<>
			<ellipse cx={l} cy={y} rx={size} ry={size * 1.15} fill="#fff" stroke={K} strokeWidth={OUT} />
			<ellipse cx={r} cy={y} rx={size} ry={size * 1.15} fill="#fff" stroke={K} strokeWidth={OUT} />
			<circle cx={l + 1 + px} cy={y + 2} r={pr} fill={K} />
			<circle cx={r - 1 + px} cy={y + 2} r={pr} fill={K} />
			{expr === 'tired' && <path d={`M${l - size - 2} ${y - 3} L${l + size + 2} ${y - 3} M${r - size - 2} ${y - 3} L${r + size + 2} ${y - 3}`} stroke={K} strokeWidth={3.5} strokeLinecap="round" />}
			{lashes && <path d={`M${l - size} ${y - 6} l-6 -5 M${r + size} ${y - 6} l6 -5`} stroke={K} strokeWidth={3} strokeLinecap="round" />}
		</>
	);
};

// ─────────────────────────── TOBI (big brother, ~15) ───────────────────────────
// Low-cut fade, orange basketball jersey with number 7, grey shorts, red sneakers.
const TB = {skin: '#B97A4E', hair: '#1E1612', top: '#F08A24', top2: '#C96A10', shorts: '#6E7480', shoe: '#D8403A', mouth: '#5A1A14'};
export const Tobi: React.FC<Props> = ({pose = 'down', expr = 'neutral', mouth = 0, look = 0, flip, height}) => {
	const arms = kidArms('M70 130 ', 'M130 130 ', 30, 100);
	const [la, ra] = arms[pose] || arms.down;
	const [lx, ly] = relEnd(la), [rx, ry] = relEnd(ra);
	return wrap(200, 400, height, flip,
		<>
			<ellipse cx={100} cy={392} rx={56} ry={8} fill="#000" opacity={0.15} />
			<path d="M84 270 L84 368 M116 270 L116 368" stroke={K} strokeWidth={20} strokeLinecap="round" />
			<path d="M84 270 L84 368 M116 270 L116 368" stroke={TB.skin} strokeWidth={14} strokeLinecap="round" />
			<path d="M62 368 L96 368 L98 386 L60 386 Z M104 368 L138 368 L140 386 L102 386 Z" fill={TB.shoe} stroke={K} strokeWidth={OUT} strokeLinejoin="round" />
			<path d="M64 238 L136 238 L142 300 L106 300 L100 276 L94 300 L58 300 Z" fill={TB.shorts} stroke={K} strokeWidth={OUT} strokeLinejoin="round" />
			<rect x={92} y={104} width={16} height={22} fill={TB.skin} stroke={K} strokeWidth={OUT} />
			<path d="M66 126 Q100 116 134 126 L138 250 L62 250 Z" fill={TB.top} stroke={K} strokeWidth={OUT} strokeLinejoin="round" />
			<path d="M84 122 Q100 140 116 122" stroke={TB.top2} strokeWidth={5} fill="none" />
			<text x={100} y={200} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={46} fill="#fff" stroke={K} strokeWidth={2}>7</text>
			<Arm d={la} color={TB.skin} w={14} />
			<Arm d={ra} color={TB.skin} w={14} />
			{pose === 'phone' && <rect x={rx - 12} y={ry - 30} width={24} height={38} rx={5} fill="#2C3247" stroke={K} strokeWidth={OUT} />}
			<Hand x={lx} y={ly} skin={TB.skin} />
			<Hand x={rx} y={ry} skin={TB.skin} />
			<circle cx={64} cy={80} r={8} fill={TB.skin} stroke={K} strokeWidth={OUT} />
			<circle cx={136} cy={80} r={8} fill={TB.skin} stroke={K} strokeWidth={OUT} />
			<ellipse cx={100} cy={76} rx={36} ry={38} fill={TB.skin} stroke={K} strokeWidth={OUT} />
			<path d="M64 68 Q62 34 100 32 Q138 34 136 68 Q130 50 100 48 Q70 50 64 68 Z" fill={TB.hair} stroke={K} strokeWidth={OUT} strokeLinejoin="round" />
			<RoundEyes l={86} r={114} y={80} expr={expr} look={look} size={10} />
			<Brows lx={86} rx={114} y={64} expr={expr} color={TB.hair} w={9} />
			<path d="M100 88 Q105 95 98 97" stroke={K} strokeWidth={2.5} fill="none" strokeLinecap="round" />
			<Mouth cx={100} cy={104} w={9} open={mouth} expr={expr} dark={TB.mouth} />
		</>,
	);
};

// ─────────────────────────── ADA (little sister, ~10) ───────────────────────────
// Two afro puffs with pink bobbles, big eyes with lashes, pink dress with white collar, yellow sandals.
const AD = {skin: '#A86A40', hair: '#1E1612', dress: '#F27BA6', dress2: '#D45A88', shoe: '#F4D35E', mouth: '#5A1A14'};
export const Ada: React.FC<Props> = ({pose = 'down', expr = 'neutral', mouth = 0, look = 0, flip, height}) => {
	const arms = kidArms('M74 140 ', 'M126 140 ', 26, 84);
	const [la, ra] = arms[pose] || arms.down;
	const [lx, ly] = relEnd(la), [rx, ry] = relEnd(ra);
	return wrap(200, 400, height, flip,
		<>
			<ellipse cx={100} cy={392} rx={50} ry={8} fill="#000" opacity={0.15} />
			<path d="M88 280 L88 370 M112 280 L112 370" stroke={K} strokeWidth={18} strokeLinecap="round" />
			<path d="M88 280 L88 370 M112 280 L112 370" stroke={AD.skin} strokeWidth={12} strokeLinecap="round" />
			<path d="M70 372 L100 372 L100 386 L68 386 Z M100 372 L130 372 L132 386 L100 386 Z" fill={AD.shoe} stroke={K} strokeWidth={OUT} strokeLinejoin="round" />
			<rect x={92} y={118} width={16} height={22} fill={AD.skin} stroke={K} strokeWidth={OUT} />
			<path d="M72 138 Q100 128 128 138 L150 296 Q100 306 50 296 Z" fill={AD.dress} stroke={K} strokeWidth={OUT} strokeLinejoin="round" />
			<path d="M80 134 Q90 152 100 138 Q110 152 120 134" fill="#fff" stroke={K} strokeWidth={2.5} strokeLinejoin="round" />
			<path d="M58 270 Q100 280 142 270" stroke={AD.dress2} strokeWidth={5} fill="none" />
			<Arm d={la} color={AD.skin} w={12} />
			<Arm d={ra} color={AD.skin} w={12} />
			{pose === 'phone' && <rect x={rx - 11} y={ry - 28} width={22} height={34} rx={5} fill="#2C3247" stroke={K} strokeWidth={OUT} />}
			<Hand x={lx} y={ly} skin={AD.skin} r={9} />
			<Hand x={rx} y={ry} skin={AD.skin} r={9} />
			<circle cx={56} cy={48} r={24} fill={AD.hair} stroke={K} strokeWidth={OUT} />
			<circle cx={144} cy={48} r={24} fill={AD.hair} stroke={K} strokeWidth={OUT} />
			<circle cx={72} cy={62} r={7} fill={AD.dress} stroke={K} strokeWidth={2.5} />
			<circle cx={128} cy={62} r={7} fill={AD.dress} stroke={K} strokeWidth={2.5} />
			<ellipse cx={100} cy={90} rx={34} ry={34} fill={AD.skin} stroke={K} strokeWidth={OUT} />
			<path d="M68 82 Q68 54 100 54 Q132 54 132 82 Q122 66 100 66 Q78 66 68 82 Z" fill={AD.hair} stroke={K} strokeWidth={OUT} strokeLinejoin="round" />
			<RoundEyes l={87} r={113} y={92} expr={expr} look={look} size={10} lashes />
			<Brows lx={87} rx={113} y={76} expr={expr} color={AD.hair} w={8} />
			<circle cx={76} cy={106} r={5} fill="#E8708F" opacity={0.6} />
			<circle cx={124} cy={106} r={5} fill="#E8708F" opacity={0.6} />
			<Mouth cx={100} cy={112} w={7} open={mouth} expr={expr} dark={AD.mouth} />
		</>,
	);
};
