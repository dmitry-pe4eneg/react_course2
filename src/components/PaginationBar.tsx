import type { PaginationInfo, QueryValues } from '../interfaces';
import type { ReactNode } from 'react';
import { buildQueryString } from '../rickandmorty/rickandmorty';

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

  const go = (page: number) => {
    window.location.assign(buildQueryString({ ...queryParams, page }));
  };

  return (
    <>
      <button type="button" disabled={current <= 1} onClick={() => go(current - 1)}>
        Prev
      </button>
      {pages.map((page) => (
        <button
          key={page}
          type="button"
          disabled={page === current}
          aria-current={page === current ? 'page' : undefined}
          onClick={() => go(page)}
        >
          {page}
        </button>
      ))}
      <button type="button" disabled={current >= totalPages} onClick={() => go(current + 1)}>
        Next
      </button>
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
