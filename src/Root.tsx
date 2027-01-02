import React from 'react';
import {Composition} from 'remotion';
import {CastSheet} from './CastSheet';
import {SiblingsSheet} from './SiblingsSheet';
import {Cupboard, CUPBOARD_FRAMES} from './episodes/cupboard/Cupboard';
import {CupboardThumb} from './thumbs/CupboardThumb';
import {Ep02Thumb} from './thumbs/Ep02Thumb';
import {Ep04, EP04_FRAMES} from './episodes/ep04/Ep04';
import {Ep04Thumb} from './thumbs/Ep04Thumb';
import {Ep02, DURATION_FRAMES} from './episodes/ep02/Ep02';
import {Ep05, EP05_FRAMES} from './episodes/ep05/Ep05';
import {Ep05Thumb} from './thumbs/Ep05Thumb';
import {Ep06, EP06_FRAMES} from './episodes/ep06/Ep06';
import {Ep06Thumb} from './thumbs/Ep06Thumb';
import {Trailer, TRAILER_FRAMES} from './episodes/trailer/Trailer';
import {Ep07, EP07_FRAMES} from './episodes/ep07/Ep07';
import {Ep07Thumb} from './thumbs/Ep07Thumb';

import {Ep08, EP08_FRAMES} from './episodes/ep08/Ep08';
import {Ep08Thumb} from './thumbs/Ep08Thumb';
import {Ep09, EP09_FRAMES} from './episodes/ep09/Ep09';
import {Ep09Short, EP09S_FRAMES} from './episodes/ep09/Ep09Short';
import {Ep09Thumb, Ep09ShortThumb} from './thumbs/Ep09Thumb';

export const Root: React.FC = () => (
	<>
		<Composition id="Ep02" component={Ep02} durationInFrames={DURATION_FRAMES} fps={30} width={1920} height={1080} />
		<Composition id="CastSheet" component={CastSheet} durationInFrames={1} fps={30} width={1920} height={1080} />
		<Composition id="Ep02ThumbA" component={Ep02Thumb as any} defaultProps={{variant: 'A'}} durationInFrames={1} fps={30} width={1920} height={1080} />
		<Composition id="Ep02ThumbB" component={Ep02Thumb as any} defaultProps={{variant: 'B'}} durationInFrames={1} fps={30} width={1920} height={1080} />
		<Composition id="SiblingsSheet" component={SiblingsSheet} durationInFrames={1} fps={30} width={1920} height={1080} />
		<Composition id="Cupboard" component={Cupboard} durationInFrames={CUPBOARD_FRAMES} fps={30} width={1920} height={1080} />
		<Composition id="CupboardThumb" component={CupboardThumb} durationInFrames={1} fps={30} width={1920} height={1080} />
		<Composition id="Ep04" component={Ep04} durationInFrames={EP04_FRAMES} fps={30} width={1920} height={1080} />
		<Composition id="Ep04Thumb" component={Ep04Thumb} durationInFrames={1} fps={30} width={1920} height={1080} />
		<Composition id="Ep05" component={Ep05} durationInFrames={EP05_FRAMES} fps={30} width={1920} height={1080} />
		<Composition id="Ep05Thumb" component={Ep05Thumb} durationInFrames={1} fps={30} width={1920} height={1080} />
		<Composition id="Ep06" component={Ep06} durationInFrames={EP06_FRAMES} fps={30} width={1920} height={1080} />
		<Composition id="Ep06Thumb" component={Ep06Thumb} durationInFrames={1} fps={30} width={1920} height={1080} />
		<Composition id="Ep07" component={Ep07} durationInFrames={EP07_FRAMES} fps={30} width={1920} height={1080} />
		<Composition id="Ep07Thumb" component={Ep07Thumb} durationInFrames={1} fps={30} width={1920} height={1080} />
		<Composition id="Ep08" component={Ep08} durationInFrames={EP08_FRAMES} fps={30} width={1920} height={1080} />
		<Composition id="Ep08Thumb" component={Ep08Thumb} durationInFrames={1} fps={30} width={1920} height={1080} />
		<Composition id="Ep09" component={Ep09} durationInFrames={EP09_FRAMES} fps={30} width={1920} height={1080} />
		<Composition id="Ep09Thumb" component={Ep09Thumb} durationInFrames={1} fps={30} width={1920} height={1080} />
		<Composition id="Ep09Short" component={Ep09Short} durationInFrames={EP09S_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="Ep09ShortThumb" component={Ep09ShortThumb} durationInFrames={1} fps={30} width={1080} height={1920} />
		<Composition id="Trailer" component={Trailer} durationInFrames={TRAILER_FRAMES} fps={30} width={1920} height={1080} />
	</>
);
