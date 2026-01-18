//practice 3
console.log("-----------------------------------------------");

var input = 81;
var i ;
var factors = [];
for(i = 1; i <= input; i++){
    if(input % i == 0 ){
        factors.push(i); //push and store the values
    }
}
console.log("The factors of " + input + " are: " + factors.join(",")); // join the values

// console.log("-----------------------------------------------");
//practice 4
// var input = 7;
// var i = 0;
// while(i < input){
//     console.log( "*".repeat(input)); /// is a method to repeat the 
//     i++;
// }
console.log("-----------------------------------------------");
//practice 4-1
// var input = 5;
// var row =""
// for(var i = 0; i < input; i++){
//     row = row + "*";
// }
// console.log(row)
// var square =""
// for(var j = 1; j < input; j++){
//     square = square + row + "\n";
// }
// console.log(square)


// console.log("-----------------------------------------------");

// var input = 4;
// for(var i = 1 ; i <=input; i++){
//     if(input % i == 0){
//     }
// }
// console.log(input +"is a prime number")

