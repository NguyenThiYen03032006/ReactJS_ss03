"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const s = "hello world apple banana orange pumpkin cucumber";
function dup(w) {
    const c = new Set();
    for (const ch of w) {
        if (c.has(ch))
            return true;
        c.add(ch);
    }
    return false;
}
function longestUnique(s) {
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
