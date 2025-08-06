const s: string = "hello world apple banana orange pumpkin cucumber";

function dup(w: string): boolean {
  const c = new Set<string>();
  for (const ch of w) {
    if (c.has(ch)) return true;
    c.add(ch);
  }
  return false;
}

function longestUnique(s: string): string | null {
  const ws = s.split(/\s+/);
  let res = "";
  for (const w of ws) {
    if (!dup(w) && w.length > res.length) {
      res = w;
    }
  }
  return res || null;
}

console.log(longestUnique(s));
