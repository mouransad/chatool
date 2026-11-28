const pageNumbers = (start: number, end: number) =>
  Array.from({ length: end - start + 1 }, (_, index) => start + index);

export const pageInteger = (value: number, fallback: number) =>
  Number.isFinite(value)
    ? Math.min(Number.MAX_SAFE_INTEGER, Math.max(0, Math.floor(value)))
    : fallback;

type PageItem = number | "start-gap" | "end-gap";

export const getPageRange = (
  page: number,
  count: number,
  boundaryCount: number,
  siblingCount: number,
): PageItem[] => {
  const boundary = Math.min(5, Math.max(1, pageInteger(boundaryCount, 1)));
  const siblings = Math.min(5, pageInteger(siblingCount, 1));
  const windowSize = 2 * siblings + 1;
  // Reserve one slot for each gap. If all pages fit, every slot is a number.
  if (count <= 2 * boundary + windowSize + 2) return pageNumbers(1, count);

  const leftEnd = boundary;
  const rightStart = count - (boundary - 1);
  const start = Math.min(
    Math.max(page - siblings, leftEnd + 2),
    rightStart - windowSize - 1,
  );
  const end = start + (windowSize - 1);

  // A single omitted page takes the place of the ellipsis near either edge.
  return [
    ...pageNumbers(1, leftEnd),
    start - leftEnd === 2 ? leftEnd + 1 : "start-gap",
    ...pageNumbers(start, end),
    rightStart - end === 2 ? rightStart - 1 : "end-gap",
    ...pageNumbers(rightStart, count),
  ];
};
