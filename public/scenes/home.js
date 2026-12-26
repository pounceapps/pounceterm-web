// The flagship home-page scene — faithful to what PounceTERM actually does.
// A LOCAL tab (profiles are local; the status bar's "local" stays true), the
// real command Start Claude types, the real profile banner the app prints,
// and Claude Code's real permission-prompt shape. Narration = shell comments.
window.PT_HOME_SCENE = {
  title: 'PounceTERM — app',
  tabs: ['app'],
  steps: [
    { type: 'out', lines: [['dim', '# right-click this tab → Start Claude here…']], ms: 1100 },
    {
      type: 'dialog', profile: 'work-enterprise', perm: 'Accept edits', ms: 2600,
      preview: '( export CLAUDE_CONFIG_DIR=~/.claude-profiles/work-enterprise ; claude --permission-mode acceptEdits )',
    },
    {
      type: 'out', lines: [
        ['prm', '❯ ( export CLAUDE_CONFIG_DIR=~/.claude-profiles/work-enterprise ; claude --permission-mode acceptEdits )'],
      ], ms: 700,
    },
    { type: 'out', lines: [['dim', '── PounceTERM · Claude profile: work-enterprise — if asked to log in, sign in as the account/org THIS profile is for ──']], ms: 700 },
        { type: 'badge', text: 'Claude · work-enterprise', on: true },
    { type: 'out', lines: [['grn', '✳ Welcome to Claude Code']], ms: 800 },
    { type: 'type', text: 'fix the flaky retry test and run the suite' },
    { type: 'rename', name: 'Fix the flaky retry test' },
    { type: 'out', lines: [['dim', '# the tab now says what Claude is doing.']], ms: 500 },
    {
      type: 'out', lines: [
        ['dim', '✳ Reading internal/retry/backoff_test.go…'],
        ['dim', '✳ The jitter bound is off by one at the window edge — editing…'],
      ], ms: 1100,
    },
    {
      type: 'out', lines: [
        ['amb', '  Bash(go test ./internal/retry/…)'],
        ['amb', '  Do you want to proceed?   ❯ 1. Yes   2. No'],
      ], ms: 500,
    },
    { type: 'rename', name: 'Fix the flaky retry test · needs you' },
    { type: 'out', lines: [['dim', '# waiting for you, so the tab says so.']], ms: 1200 },
    { type: 'rename', name: 'Fix the flaky retry test' },
    {
      type: 'out', lines: [
        ['dim', '# reads and edits were free — running asked first. That gate is yours.'],
        ['grn', 'ok      demo/app/internal/retry      2.41s'],
      ], ms: 600,
    },
    { type: 'out', lines: [['dim', '# switch away while it runs — the tab notifies you when it finishes.']], ms: 700 },
    {
      type: 'path', cls: 'dim', ms: 900,
      pre: '\u2733 wrote ', path: 'docs/retry-plan.md', post: ' — and the notes are in docs/',
    },
    { type: 'out', lines: [['dim', '# every path it prints is a link. right-click one:']], ms: 500 },
    {
      type: 'menu', title: 'RETRY-PLAN.MD', pick: 'Preview here', ms: 1200,
      items: ['Preview here', 'Open with default app', 'Reveal in Finder', 'Edit in PouncePad', 'Copy path'],
    },
    { type: 'tab', name: 'retry-plan.md' },
    { type: 'out', lines: [['grn', '# rendered right here — Markdown and Mermaid, read-only, live-reloading']], ms: 700 },
  ],
};
