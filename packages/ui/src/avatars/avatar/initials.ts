const segmenter =
  typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter("en", { granularity: "grapheme" })
    : undefined;

const firstGrapheme = (value: string) =>
  segmenter?.segment(value)[Symbol.iterator]().next().value?.segment ??
  Array.from(value)[0] ??
  "";

export const getInitials = (name?: string) => {
  const words = name?.trim().split(/\s+/u).filter(Boolean);
  if (!words?.length) return "";

  const first = firstGrapheme(words[0]!);
  const last = words.length > 1 ? firstGrapheme(words.at(-1)!) : "";
  return firstGrapheme(first.toUpperCase()) + firstGrapheme(last.toUpperCase());
};
