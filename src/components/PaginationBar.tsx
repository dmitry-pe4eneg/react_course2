import type { PaginationInfo, QueryValues } from '../interfaces';
import type { ReactNode } from 'react';
import { buildQueryString } from '../rickandmorty/rickandmorty';
import { Link } from 'react-router';

function renderPageButtons(
  queryParams: QueryValues,
  totalPages: number,
  maxVisible = 5,
): ReactNode {
  if (totalPages < 2) return null;
  const current = queryParams.page;
  const visibleCount = Math.min(totalPages, maxVisible);

  let start = current - Math.floor(visibleCount / 2);
  if (start < 1) start = 1;
  if (start + visibleCount - 1 > totalPages) {
    start = totalPages - visibleCount + 1;
  }

  const pages: number[] = [];
  for (let i = 0; i < visibleCount; i++) {
    pages.push(start + i);
  }
  const toPage = (page: number) => buildQueryString({ ...queryParams, page });
  return (
    <>
      {current <= 1 ? (
        <span aria-disabled="true">Prev</span>
      ) : (
        <Link to={toPage(current - 1)}>Prev</Link>
      )}

      {pages.map((page) =>
        page === current ? (
          <span key={page} aria-current="page">
            {page}
          </span>
        ) : (
          <Link key={page} to={toPage(page)}>
            {page}
          </Link>
        ),
      )}

      {current >= totalPages ? (
        <span aria-disabled="true">Next</span>
      ) : (
        <Link to={toPage(current + 1)}>Next</Link>
      )}
    </>
  );
}

export default function PaginationBar({ info }: { info: PaginationInfo | undefined }) {
  if (!info) return null;

  const currentPage = info.queryParams.page || 1;

  return (
    <div className="pagination-bar">
      <p>Count: {info.count}</p>
      <p>
        Page: {currentPage} / {info.pages}
      </p>

      {renderPageButtons(info.queryParams, info.pages)}
    </div>
  );
}
