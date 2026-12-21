import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import MainLayout from './MainLayout';

vi.mock('../components/NavBar', () => ({
  NavBar: () => <div data-testid="mock-navbar">NavBar</div>,
}));

function HomePage() {
  return <div>Home Content</div>;
}

function AboutPage() {
  return <div>About Content</div>;
}

describe('MainLayout', () => {
  it('renders main container, NavBar, and matched Outlet route', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    const main = screen.getByRole('main');
    expect(main).toHaveClass('container');
    expect(container.querySelector('main.container')).toBe(main);

    expect(screen.getByTestId('mock-navbar')).toBeInTheDocument();
    expect(screen.getByText('Home Content')).toBeInTheDocument();
    expect(screen.queryByText('About Content')).not.toBeInTheDocument();
  });

  it('renders nested child routes inside Outlet', () => {
    render(
      <MemoryRouter initialEntries={['/about']}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByTestId('mock-navbar')).toBeInTheDocument();
    expect(screen.getByText('About Content')).toBeInTheDocument();
    expect(screen.queryByText('Home Content')).not.toBeInTheDocument();
  });
});
