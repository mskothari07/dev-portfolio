import type { Build } from '../types';

/** After hours — the best of what I build outside work. Keep it short; quality over count. */
export const builds: Build[] = [
  {
    id: 'whisper-room',
    name: 'Whisper Room',
    year: '2025',
    kind: 'Web app',
    tagline: 'A chat room that forgets.',
    body:
      'Make a room, share its ID, talk in real time. Messages are passed along and never saved — and deleting the room clears it for everyone, at once.',
    stack: 'Next.js 15 · React 19 · Socket.IO · Redis',
    links: [
      { label: 'Try it', href: 'https://whisper-room.vercel.app' },
      { label: 'Frontend code', href: 'https://github.com/mskothari07/whisper-room' },
      { label: 'Server code', href: 'https://github.com/mskothari07/whisper-room-server' },
    ],
    demo: 'chat',
  },
  {
    id: 'own-claude-code',
    name: 'My own Claude Code',
    year: '2026',
    kind: 'Command-line tool',
    tagline: 'An AI coding agent, from scratch.',
    body:
      'Give it a task and it runs the model in a loop — reading files, writing files and running shell commands until the job is done. Built in TypeScript on Bun, as a CodeCrafters challenge.',
    stack: 'TypeScript · Bun · OpenAI SDK · OpenRouter',
    links: [
      { label: 'Code', href: 'https://github.com/mskothari07/myown-claude-code' },
    ],
    demo: 'terminal',
  },
];

/** What's on the workbench right now — shown as PENDING until it ships. */
export const workbench = {
  title: 'An iOS app for everything',
  body: 'Expenses, fitness and the rest of my day in one place — the app I wanted and couldn’t find. It lands here when it’s ready.',
};
