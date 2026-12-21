import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import type { PaginationInfo } from '../interfaces';
import PaginationBar from './PaginationBar';

function paginationInfo(overrides?: Partial<PaginationInfo>): PaginationInfo {
  return {
    count: 100,
    pages: 10,
    queryParams: {
      page: 1,
      name: '',
      type: '',
      species: '',
      status: '',
      gender: '',
    },
    ...overrides,
  };
}

describe('PaginationBar', () => {
  it('empty if info is undefined', () => {
    const { container } = render(<PaginationBar info={undefined} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('renders count, current page, no page links in case if totalPages < 2', () => {
    render(<PaginationBar info={paginationInfo({ count: 1, pages: 1 })} />);
    expect(screen.getByText('Count: 1')).toBeVisible();
    expect(screen.getByText('Page: 1 / 1')).toBeVisible();
    expect(screen.queryByRole('link', { name: 'Prev' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: '1' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Next' })).not.toBeInTheDocument();
  });

  it('page 1: hides Prev link, shows Next link, page 3 in, page 8 out', () => {
    render(
      <MemoryRouter>
        <PaginationBar
          info={paginationInfo({
            pages: 10,
            queryParams: { ...paginationInfo().queryParams, page: 1 },
          })}
        />
      </MemoryRouter>,
    );
    expect(screen.queryByRole('link', { name: 'Prev' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Next' })).toHaveAttribute('href', '/?page=2');
    expect(screen.getByRole('link', { name: '3' })).toBeVisible();
    expect(screen.queryByRole('link', { name: '8' })).not.toBeInTheDocument();
  });

  it('last page: shows Prev link, hides Next link', () => {
    render(
      <MemoryRouter>
        <PaginationBar
          info={paginationInfo({
            pages: 6,
            queryParams: { ...paginationInfo().queryParams, page: 6 },
          })}
        />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'Prev' })).toHaveAttribute('href', '/?page=5');
    expect(screen.queryByRole('link', { name: 'Next' })).not.toBeInTheDocument();
  });
});
