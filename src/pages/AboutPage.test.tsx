import { render, screen } from '@testing-library/react';
import AboutPage from './AboutPage';
import { MemoryRouter } from 'react-router';
describe('AboutPage', () => {
  it('renders heading', () => {
    render(
      <MemoryRouter>
        <AboutPage />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { level: 1, name: /About page/iu })).toBeVisible();
  });
});
