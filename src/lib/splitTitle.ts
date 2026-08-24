export interface SplitTitle {
  main: string;
  joke: string | null;
}

export function splitTitle(title: string): SplitTitle {
  const match = title.match(/^(.*) \(([^)]+)\)$/);
  if (!match) return { main: title, joke: null };
  return { main: match[1], joke: match[2] };
}
