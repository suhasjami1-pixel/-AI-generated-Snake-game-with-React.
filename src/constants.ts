/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Track } from './types';

export const GRID_SIZE = 20;
export const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
export const INITIAL_DIRECTION = 'UP';
export const GAME_SPEED = 150;

export const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Pulse',
    artist: 'AI Composer v1',
    description: 'A driving synthwave track with heavy bass and retro leads.',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // Placeholder audio
    color: '#00f3ff', // Cyan
  },
  {
    id: '2',
    title: 'Cyber Drift',
    artist: 'Neural Beats',
    description: 'Ethereal pads combined with sharp percussion and futuristic glitch effects.',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', // Placeholder audio
    color: '#ff00ff', // Magenta
  },
  {
    id: '3',
    title: 'Digital Horizon',
    artist: 'Synth Mind',
    description: 'An uplifting journey through a digital cityscape with soaring melodies.',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', // Placeholder audio
    color: '#39ff14', // Lime
  },
];
