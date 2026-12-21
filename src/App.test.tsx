import { render, screen } from '@testing-library/react';
import { App } from './App';

vi.mock('./pages/ListPage', () => ({
  default: () => <div>ListPage mock</div>,
}));

vi.mock('./pages/CharacterPage', () => ({
  default: () => <div>CharacterPage mock</div>,
}));

describe('App routing', () => {
  it('renders ListPage inside MainLayout', () => {
    window.history.pushState({}, '', '/');
    render(<App />);
    expect(screen.getByText('ListPage mock')).toBeVisible();
  });

  it('renders AboutPage', () => {
    window.history.pushState({}, '', '/about');
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: /About page/iu })).toBeVisible();
  });

  it('renders CharacterPage for "/character/:id"', () => {
    window.history.pushState({}, '', '/character/19');
    render(<App />);
    expect(screen.getByText('CharacterPage mock')).toBeVisible();
  });

  it('renders real NotFoundPage for unknown routes', () => {
    window.history.pushState({}, '', '/wrong/path');
    render(<App />);
    expect(
      screen.getByRole('heading', { level: 1, name: /404: no bugs here, just empty space\./iu }),
    ).toBeVisible();
  });
});
