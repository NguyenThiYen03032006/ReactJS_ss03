"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let firstName = "john";
let lastName = "doe";
function check(val) {
    if (val.length === 0)
        return val;
    let c = val[0] || ' ';
    if (c !== c.toUpperCase()) {
        return c.toUpperCase() + val.slice(1);
    }
    return val;
}
firstName = check(firstName);
lastName = check(lastName);
console.log(firstName + ' ' + lastName);
