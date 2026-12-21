import { render, screen } from '@testing-library/react';
import NotFoundPage from './NotFoundPage';
import { MemoryRouter } from 'react-router';

describe('NotFoundPage', () => {
  it('renders', () => {
    render(
      <MemoryRouter>
        <NotFoundPage />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole('heading', { level: 1, name: /404: No bugs here, just empty space./iu }),
    ).toBeVisible();
  });
});
