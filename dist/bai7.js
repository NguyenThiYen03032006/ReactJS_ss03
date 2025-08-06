"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function removeDuplicates(str) {
    let str2 = [...str].filter((c, index, arr) => arr.indexOf(c) === index).join('');
    return str2;
}
console.log(removeDuplicates("banana"));
