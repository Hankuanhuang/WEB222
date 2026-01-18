// // console.log("line1\nline2")
// var input = 5;

// for(var i = 1; i <= input ; i++){
//         var row = " ";
//     for(var j = 1; j <= input; j++){
//         // row += "*";
//         row = row +  "*";
//     }
//     console.log(row);
// }

console.log("-------------------------------------------------");

var input = 5;
var result = "";

for(var i = 1; i <= input; i++){
    for(var j = 1; j <= input; j++){
        result += "*"
    }
    result += "\n";
}
console.log(result);

console.log("-------------------------------------------------");

// var input4 = 3;
// var input4square = "";

// for(var i = 0; i < input4; i++){
//     for(var j = 0 ; j < input4 ; j++){
//         input4square += "* ";
//     }
//     input4square += "\n";
// }
// console.log(input4square)