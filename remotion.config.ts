import {Config} from '@remotion/cli/config';
// This network cannot download Remotion's own browser, so use the one already installed here.
Config.setBrowserExecutable('/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell');
Config.setVideoImageFormat('jpeg');
