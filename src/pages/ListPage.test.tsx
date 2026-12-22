import { render, screen } from '@testing-library/react';
import ListPage from './ListPage';
import { MemoryRouter } from 'react-router';

describe('ListPage', () => {
  it('renders', () => {
    render(
      <MemoryRouter>
        <ListPage />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { level: 1, name: /List page/iu })).toBeVisible();
  });
});
