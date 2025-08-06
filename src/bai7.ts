
function removeDuplicates(str:string):string{
    let str2: string=[...str].filter((c, index, arr) => arr.indexOf(c) === index).join('')
    return str2
}
console.log(removeDuplicates("banana")); 
