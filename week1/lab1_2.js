let input = 5;
var i = 1;
for(let j = 1; input > 0 ; input--,j++){
    i *=input;
    
}
console.log(i)
////////////////////////////////////////////////////////////////////////////
// var input = 8  // this is started
// var result = 1 // this is the end
// var i = input // this is initionlize

// while(i > 0){
//     result = result * i
//     i = i - 1
// }
// console.log(input + " != " + result)
////////////////////////////////////////////////////////////////////////////

// var input = 8;
// var result = 1;
// var steps = "";

// for(let i = input ; i > 0 ; i -- ){
//     result *= i;
//     steps += i;
    
//     if(i > 1){
//         steps += "*";
//     }
// }

// console.log(input + "!=" + result);
// console.log(input + "!=" + steps +"="+ result);

// ////////////////////////////////////////////////////////////////////////////
// var i; ///don't use it like this
// for(i = 0; i <= 10; i++){
//     console.log(i)
// }
// console.log("-----------------------------")
// for(let i = 11; i <=20; i++){
//     console.log(i)
// }