// var input = 25;
// var result = "The factor of " + input + " are ";

// for(var i = 0 ; i <=input ; i++){
//     if(input % i === 0){
//         // result += i + " ";
//         result = result + (i + " ,");
//     }
// }
// console.log(result);
////////////////////////////////////////////////////
var input = 81;
var factors = [];

for(var i = 1; i <= input ; i++){
    if(input % i === 0){
        factors.push(i);
    }
}
console.log("The factors of " + input + " are " + factors.join(","));