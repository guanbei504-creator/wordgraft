// Input only: keyboard shortcuts and the start / play-again buttons. Card and node
// clicks are wired where the buttons are built (render.js), and every intent flows
// back through one callback so main.js owns the game flow.
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

export const ACTION_START = 1;
export const ACTION_SKIP = 2;

/**
 * Watch the keyboard and the two big buttons. `screen` is read fresh on every key,
 * so the same keys mean the right thing on each screen:
 * Space/Enter starts (or restarts), 1/2/3 pick a card, Tab cycles the words on the
 * tree, Enter grafts the picked card onto the highlighted word, S skips the hand.
 */
export function createInput(onKey) {
  const startButton = document.getElementById('start-button');
  const againButton = document.getElementById('again-button');

  startButton.addEventListener('click', () => onKey({ kind: 'start' }));
  againButton.addEventListener('click', () => onKey({ kind: 'start' }));

  document.addEventListener('keydown', (event) => {
    if (event.key === ' ' || event.key === 'Enter') {
      const screen = document.body.dataset.screen;
      if (screen === SCREEN_TITLE || screen === SCREEN_OVER) {
        event.preventDefault();
        onKey({ kind: 'start' });
        return;
      }
      if (screen === SCREEN_PLAY && event.key === 'Enter') {
        event.preventDefault();
        onKey({ kind: 'confirm' });
        return;
      }
    }
    if (document.body.dataset.screen !== SCREEN_PLAY) return;
    if (event.key >= '1' && event.key <= '3') {
      onKey({ kind: 'card', index: Number(event.key) - 1 });
    } else if (event.key === 'Tab') {
      event.preventDefault();
      onKey({ kind: 'cycle', back: event.shiftKey });
    } else if (event.key === 's' || event.key === 'S') {
      onKey({ kind: 'skip' });
    }
  });
}
