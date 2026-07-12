import { render, screen } from '@testing-library/react';
import App from './App';

test('rendert die Lern-App mit Titel und Lektionen', () => {
  render(<App />);

  expect(screen.getByText(/Lern-App Sachsen/i)).toBeInTheDocument();
  expect(screen.getByText(/Wähle dein nächstes Abenteuer/i)).toBeInTheDocument();
});
