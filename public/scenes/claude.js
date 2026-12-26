// Scenes for the /claude page — each one SHOWS the feature it sits beside.
window.PT_CLAUDE_SCENES = {
  gate: {
    title: 'PounceTERM — the gate',
    tabs: ['Fix the migration'],
    steps: [
      { type: 'badge', text: 'Claude · work-enterprise', on: true },
      { type: 'type', text: 'clean up the failing migration and rerun it' },
      { type: 'out', lines: [['dim', '✳ reading db/migrations/0142_backfill.sql… (reads are free)'], ['dim', '✳ typing a fix into the editor… (typing is free — Enter is yours)']], ms: 900 },
      { type: 'out', lines: [['amb', '❯ make migrate-dev'], ['dim', '  ^ drafted by Claude, waiting for you']], ms: 1000 },
      { type: 'out', lines: [['dim', 'executing needs THIS tab’s AI-control — a human-only switch, off by default.'], ['grn', 'you press Enter  →  migrate-dev: ok (0142 applied)']], ms: 400 },
    ],
  },
};
