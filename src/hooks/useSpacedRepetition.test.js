import { renderHook, act } from '@testing-library/react';
import { useSpacedRepetition } from './useSpacedRepetition';

describe('useSpacedRepetition', () => {
  it('erkennt Englisch als Förderfach, wenn der schwächste Bereich Englisch ist', () => {
    const { result } = renderHook(() => useSpacedRepetition());

    act(() => {
      result.current.recordAnswer('english-lesson', false, 'hard');
    });

    const focus = result.current.getSupportFocus([
      { id: 'english-lesson', title: 'Everyday English', subject: 'Englisch' }
    ]);

    expect(focus).toBe('Englisch');
  });
});
