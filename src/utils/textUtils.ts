const HEBREW_RANGE = /[\u0590-\u05FF]/;

export function isHebrew(text: string): boolean {
  let hebrewCount = 0;
  let latinCount = 0;
  for (const char of text) {
    if (HEBREW_RANGE.test(char)) hebrewCount++;
    else if (/[a-zA-Z]/.test(char)) latinCount++;
  }
  return hebrewCount > latinCount;
}

export function splitIntoWords(text: string): string[] {
  return text.trim().split(/\s+/).filter(Boolean);
}

export function chunkWords(words: string[], chunkSize: number): string[] {
  const chunks: string[] = [];
  for (let i = 0; i < words.length; i += chunkSize) {
    chunks.push(words.slice(i, i + chunkSize).join(' '));
  }
  return chunks;
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
