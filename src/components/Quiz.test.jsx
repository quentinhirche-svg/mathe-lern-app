import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Quiz from './Quiz';

describe('Quiz', () => {
  it('resets the state when a new task is shown', async () => {
    const user = userEvent.setup();
    const task = {
      question: '2 + 3 = ?',
      options: ['4', '5', '6'],
      correct: 1,
      explanation: '2 + 3 = 5'
    };

    const { rerender } = render(<Quiz task={task} onAnswered={() => {}} showExplanation />);

    await user.click(screen.getByRole('button', { name: '5' }));

    rerender(<Quiz task={{ ...task, question: '4 + 1 = ?', options: ['4', '5', '6'], correct: 1, explanation: '4 + 1 = 5' }} onAnswered={() => {}} showExplanation />);

    expect(screen.getByText('4 + 1 = ?')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '5' })).not.toBeDisabled();
  });
});
