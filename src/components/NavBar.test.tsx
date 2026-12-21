import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { NavBar } from './NavBar';

function renderNavBar(initialEntries: string[] = ['/']) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <NavBar />
    </MemoryRouter>,
  );
}

describe('NavBar', () => {
  it('renders header, navigation landmark, title, and links', () => {
    const { container } = renderNavBar();

    const header = container.querySelector('header.container');
    expect(header).toBeInTheDocument();

    const nav = screen.getByRole('navigation');
    expect(nav).toBeInTheDocument();

    expect(screen.getByText('Character catalog')).toBeInTheDocument();

    const homeLink = screen.getByRole('link', { name: 'Home' });
    const aboutLink = screen.getByRole('link', { name: 'About' });

    expect(homeLink).toHaveAttribute('href', '/');
    expect(aboutLink).toHaveAttribute('href', '/about');
  });
});
