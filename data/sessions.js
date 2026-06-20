// data/sessions.js
// Static, original mock content. No real audio is bundled (we don't ship
// copyrighted sound). Each session carries the metadata the UI needs:
// frequency band, a short description, and the brainwave label that a
// binaural-beats app typically surfaces.

export const CATEGORIES = ['Sleep', 'Focus', 'Meditation', 'Relax', 'Study'];

// Each session: stable id, display title, category, the beat frequency,
// the brainwave band it sits in, and a one-line description.
export const SESSIONS = [
  {
    id: 'deep-delta',
    title: 'Deep Delta Drift',
    category: 'Sleep',
    frequency: '2.5 Hz',
    band: 'Delta',
    description: 'Slow delta waves to ease you into deep, restorative sleep.',
  },
  {
    id: 'night-tide',
    title: 'Night Tide',
    category: 'Sleep',
    frequency: '3.5 Hz',
    band: 'Delta',
    description: 'A gentle tidal pulse for winding down at the end of the day.',
  },
  {
    id: 'laser-focus',
    title: 'Laser Focus',
    category: 'Focus',
    frequency: '14 Hz',
    band: 'Beta',
    description: 'Steady beta rhythm to sharpen attention during deep work.',
  },
  {
    id: 'flow-state',
    title: 'Flow State',
    category: 'Focus',
    frequency: '40 Hz',
    band: 'Gamma',
    description: 'High-frequency gamma to slip into uninterrupted flow.',
  },
  {
    id: 'still-mind',
    title: 'Still Mind',
    category: 'Meditation',
    frequency: '7 Hz',
    band: 'Theta',
    description: 'Theta waves for a calm, spacious meditative state.',
  },
  {
    id: 'inner-light',
    title: 'Inner Light',
    category: 'Meditation',
    frequency: '6 Hz',
    band: 'Theta',
    description: 'A soft, grounding tone for breath-led meditation.',
  },
  {
    id: 'evening-calm',
    title: 'Evening Calm',
    category: 'Relax',
    frequency: '10 Hz',
    band: 'Alpha',
    description: 'Relaxed alpha waves to release tension and unwind.',
  },
  {
    id: 'open-sky',
    title: 'Open Sky',
    category: 'Relax',
    frequency: '9 Hz',
    band: 'Alpha',
    description: 'An airy, weightless soundscape for letting go.',
  },
  {
    id: 'study-zone',
    title: 'Study Zone',
    category: 'Study',
    frequency: '12 Hz',
    band: 'Alpha-Beta',
    description: 'Alert-but-calm waves tuned for long study sessions.',
  },
  {
    id: 'memory-anchor',
    title: 'Memory Anchor',
    category: 'Study',
    frequency: '15 Hz',
    band: 'Beta',
    description: 'A focused beat to support recall and retention.',
  },
];

// Helpers used across screens.
export const getSessionById = (id) => SESSIONS.find((s) => s.id === id);

export const getSessionsByCategory = (category) =>
  category === 'All' ? SESSIONS : SESSIONS.filter((s) => s.category === category);

// Timer presets surfaced on the Player screen (minutes).
export const TIMER_OPTIONS = [15, 30, 60];
