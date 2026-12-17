export interface PaginationInfo {
  count: number;

  pages: number;

  current_page: number;

  next_page: number | null;

  prev_page: number | null;
}
