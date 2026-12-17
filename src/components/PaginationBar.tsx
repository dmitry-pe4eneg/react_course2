import type { PaginationInfo } from '../interfaces';
export default function PaginationBar({ info }: { info: PaginationInfo | undefined }) {
  return (
    info && (
      <div className="pagination-bar">
        <p>Count: {info?.count}</p>
        <p>
          Page: {info?.current_page} / {info?.pages}
        </p>
        {info?.prev_page && (
          <p>
            <a href={`?page=${info.prev_page}`}>Prev</a>
          </p>
        )}
        {info?.next_page && (
          <p>
            <a href={`?page=${info.next_page}`}>Next</a>
          </p>
        )}
      </div>
    )
  );
}
