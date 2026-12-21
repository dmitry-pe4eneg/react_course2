import { render, screen } from '@testing-library/react';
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

  it('renders count, current page, no page buttons in case if totalPages < 2', () => {
    render(<PaginationBar info={paginationInfo({ count: 1, pages: 1 })} />);
    expect(screen.getByText('Count: 1')).toBeVisible();
    expect(screen.getByText('Page: 1 / 1')).toBeVisible();
    expect(screen.queryByRole('button', { name: 'Prev' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '1' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Next' })).not.toBeInTheDocument();
  });

  it('page 1: disables Prev, enables Next, page 3 in, page 6 out', () => {
    render(
      <PaginationBar
        info={paginationInfo({
          pages: 10,
          queryParams: { ...paginationInfo().queryParams, page: 1 },
        })}
      />,
    );

    expect(screen.getByRole('button', { name: 'Prev' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Next' })).toBeEnabled();
    expect(screen.getByRole('button', { name: '3' })).toBeVisible();
    expect(screen.queryByRole('button', { name: '8' })).not.toBeInTheDocument();
  });

  it('last page: enables Prev, disables Next', () => {
    render(
      <PaginationBar
        info={paginationInfo({
          pages: 6,
          queryParams: { ...paginationInfo().queryParams, page: 6 },
        })}
      />,
    );
    expect(screen.getByRole('button', { name: 'Prev' })).toBeEnabled();
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
  });
});
