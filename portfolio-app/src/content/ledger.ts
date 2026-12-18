import type { Entry, Topic } from '../types';

export const ledger = {
  name: 'The Ledger',
  dek: 'Notes on building software — from systems that move money to the AI tools I use every day. Entries post when they’re ready, not on a schedule.',
};

export const topics: ('All' | Topic)[] = ['All', 'Payments', 'Building', 'AI'];

/**
 * Newest first. To publish: give the entry a body, a date, and set published: true.
 * Unpublished entries with a body are readable while you run `npm run dev`, and listed
 * as "coming soon" on the live site.
 */
export const entries: Entry[] = [
  {
    slug: 'building-a-chat-that-forgets',
    title: 'Building a chat that forgets',
    dek: 'How Whisper Room passes messages along without keeping any of them — Socket.IO rooms, one Redis set, and a delete that reaches everyone.',
    topic: 'Building',
    published: false,
    body: [
      { kind: 'p', text: 'Most chat apps are built to remember. Whisper Room is built to forget. You make a room, share its ID with whoever you want in it, and talk. When you’re done, you delete the room — and it’s gone for everyone, at the same moment.' },
      { kind: 'p', text: 'There is no message table, no history, no backup to leak. The server’s job is to pass messages along, not to keep them.' },
      { kind: 'h2', id: 'shape', text: 'The shape of it' },
      { kind: 'p', text: 'Two small pieces. A Next.js page that holds the conversation in memory, and a Node server running Socket.IO with Redis beside it. Redis never sees a message. It only tracks which connections are in which room.' },
      {
        kind: 'flow',
        steps: [
          ['create', 'the page makes a short room ID and the server opens a set for it'],
          ['join', 'the server checks the room exists, then adds your connection'],
          ['send', 'the server relays to everyone in the room — and writes nothing down'],
          ['delete', 'everyone is told, everyone leaves, the set is removed'],
        ],
      },
      { kind: 'h2', id: 'relay', text: 'Relay, don’t record' },
      { kind: 'p', text: 'Sending a message is the whole idea in four lines. The server checks the room is alive, then hands the message to everyone in it:' },
      {
        kind: 'code',
        code: [
          'socket.on(\'send-message\', async ({ sessionId, user, message }) => {',
          '  const sockets = await redis.smembers(`session:${sessionId}`);',
          '  if (sockets.length > 0) {',
          '    io.to(sessionId).emit(\'receive-message\', { sessionId, user, message });',
          '  }',
          '});',
        ].join('\n'),
      },
      { kind: 'p', text: 'Nothing is persisted on the way through. If you weren’t connected when a message went by, it never existed for you.' },
      { kind: 'h2', id: 'delete', text: 'Deleting for everyone' },
      { kind: 'p', text: 'Delete is the feature, so it has to be total. The server tells the room first, then removes every connection from it, then deletes the set:' },
      {
        kind: 'code',
        code: [
          'socket.on(\'delete-session\', async (sessionId) => {',
          '  io.to(sessionId).emit(\'session-deleted\');',
          '  const sockets = await redis.smembers(`session:${sessionId}`);',
          '  sockets.forEach((id) => io.sockets.sockets.get(id)?.leave(sessionId));',
          '  await redis.del(`session:${sessionId}`);',
          '});',
        ].join('\n'),
      },
      { kind: 'p', text: 'On the page, hearing session-deleted clears the screen and reloads. The conversation only ever lived in that tab’s memory, so there is nothing left to clean up.' },
      { kind: 'h2', id: 'next', text: 'What I’d change next' },
      {
        kind: 'list',
        items: [
          'Stronger room IDs. Math.random() is fine for a prototype; crypto.randomUUID() is what a private room deserves.',
          'No KEYS on disconnect. Scanning every room to drop one connection is fine with ten rooms and slow with ten thousand — a small reverse index fixes it.',
          'Rooms that expire. A TTL on each set, so a room nobody deletes still disappears on its own.',
        ],
      },
      { kind: 'aside', text: 'The best part of building it: the hardest feature — forgetting — turned out to be the one that needed the least code.' },
    ],
  },
  {
    slug: 'my-own-claude-code',
    title: 'Writing my own Claude Code',
    dek: 'An agent loop, three tools, and what it taught me about AI agents.',
    topic: 'AI',
    published: false,
  },
  {
    slug: 'priority-lists-to-routing',
    title: 'From priority lists to a routing engine',
    dek: 'What changes when every payout picks its own bank.',
    topic: 'Payments',
    published: false,
  },
  {
    slug: 'what-reconciliation-proves',
    title: 'What reconciliation actually proves',
    dek: 'Matching the ledger to the bank — and what to do with what doesn’t match.',
    topic: 'Payments',
    published: false,
  },
];

/** Words in a post, for the "N min read" line. */
export function wordCount(entry: Entry): number {
  return (entry.body ?? []).reduce((n, b) => {
    if (b.kind === 'p' || b.kind === 'aside' || b.kind === 'h2') return n + b.text.split(/\s+/).length;
    if (b.kind === 'list') return n + b.items.join(' ').split(/\s+/).length;
    return n;
  }, 0);
}

export const readMinutes = (entry: Entry) => Math.max(1, Math.round(wordCount(entry) / 220));

/** Whether a reader can open this entry here. */
export const canRead = (entry: Entry) => !!entry.body && (entry.published || import.meta.env.DEV);
