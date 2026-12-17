export function getPageFromUrl(url: string | null): number | null {
  if (url === null) {
    return null;
  }
  const raw = new URL(url).searchParams.get('page');
  if (raw === null || !/^[1-9]\d*$/.test(raw)) {
    return null;
  }
  return Number(raw);
}
