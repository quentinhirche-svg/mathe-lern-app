import { updateStreak } from './streak';

describe('updateStreak', () => {
  it('erhöht den Streak, wenn am nächsten Tag erneut gelernt wurde', () => {
    const result = updateStreak(3, '2026-07-12', '2026-07-13');

    expect(result.streak).toBe(4);
    expect(result.lastActiveDate).toBe('2026-07-13');
  });

  it('setzt den Streak bei einem größeren Zeitabstand zurück', () => {
    const result = updateStreak(5, '2026-07-10', '2026-07-13');

    expect(result.streak).toBe(1);
    expect(result.lastActiveDate).toBe('2026-07-13');
  });
});
