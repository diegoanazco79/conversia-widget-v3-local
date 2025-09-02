/**
 * Check if the given text is a link.
 * @param text - The text to check.
 * @returns True if the text is a link, false otherwise.
 */
const isLink = (text: string): boolean => {
  const urlMarkdownRegex = /\[.*?\]\(.*?\)/g;
  const urlRegex =
    /^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+\.[a-zA-Z]{2,}(\/[^\s]*)?$/;
  const simpleUrlRegex = /https?:\/\/[^\s/$.?#].[^\s]*/g;

  return (
    urlMarkdownRegex.test(text) ||
    urlRegex.test(text) ||
    simpleUrlRegex.test(text)
  );
};

/**
 * Adapt the length of text chunks in an array to a specified maximum length.
 * @param arr - The array of text chunks.
 * @param maxLength - The maximum length of each chunk.
 * @param delimiter - The delimiter used to split the text.
 * @returns An array of text chunks with adapted lengths.
 */
const adapterTextLength = ({
  arr,
  maxLength,
  delimiter,
}: {
  arr: string[];
  maxLength: number;
  delimiter: string;
}): string[] => {
  const result: string[] = [];
  let currentChunk = "";

  arr.forEach((item) => {
    if ((currentChunk + delimiter + item).trim().length > maxLength) {
      if (currentChunk.trim()) result.push(currentChunk.trim());
      currentChunk = item;
    } else {
      currentChunk += (currentChunk ? delimiter : "") + item;
    }
  });

  if (currentChunk.trim()) {
    result.push(currentChunk.trim());
  }

  return result;
};

/**
 * Split and adapt the length of text chunks in an array to a specified maximum length.
 * @param arr - The array of text chunks.
 * @param maxLength - The maximum length of each chunk.
 * @param delimiter - The delimiter used to split the text.
 * @returns An array of text chunks with adapted lengths.
 */
const splitAndAdapt = (
  arr: string[],
  maxLength: number,
  delimiter: string
): string[] => {
  const result: string[] = [];

  arr.forEach((text) => {
    if (isLink(text)) {
      result.push(text);
    } else if (text.length > maxLength) {
      const splitTexts = text
        .split(/(\[.*?\]\(.*?\))|(https?:\/\/[^\s/$.?#].[^\s]*)/g)
        .filter(Boolean);
      const joinedTexts = splitTexts.reduce((acc, part) => {
        if (isLink(part)) {
          acc.push(part);
        } else {
          const adaptedParts = adapterTextLength({
            arr: part.split(delimiter),
            maxLength,
            delimiter,
          });
          acc.push(...adaptedParts);
        }
        return acc;
      }, [] as string[]);
      result.push(...joinedTexts);
    } else {
      result.push(text);
    }
  });

  return result;
};

/**
 * Split a long text into smaller chunks with a maximum length of characters.
 * @param text - The text to split.
 * @returns An array of text chunks with a maximum length of characters.
 */
export const textSplitter = (text: string, length: number): string[] => {
  if (text.length <= length) return [text];

  const sections2n = text.split("\n\n");

  let adaptedSections = adapterTextLength({
    arr: sections2n,
    maxLength: length,
    delimiter: "\n\n",
  });

  adaptedSections = splitAndAdapt(adaptedSections, length, "\n");

  adaptedSections = splitAndAdapt(adaptedSections, length, ".");
  return adaptedSections;
};
