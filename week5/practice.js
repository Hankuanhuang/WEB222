// var patt =/pattern/[modifiers];
//or
// var patt = new RegExp(pattern[, modifiers]);

var str = "welcome to Toronto";
var patt1 = /to/i;
var result = str.match(patt1);

console.log(result);
console.log(result[0])
console.log(result.input);

