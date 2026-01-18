/*Q1*/
var input = 30012;
if(input %2 == 0){ // % is taking the remainder
    console.log(input + " is a even number");
}
else{
    console.log(input + " is a odd number");
}
console.log("-------------------------------------------");
// /*Q2*/
// var input = 5 ;
// var temp = 1;

// for(var i = 1 ; i <= input ; i++){
//     temp *= i;
// }
// console.log(input + "!=" + temp);
// console.log("-------------------------------------------");
///////////////////////////////////////////////////////////
/*Q2*/
var input2 = 8;
var inputfactorial = 1;

for(var i = input2; i > 1 ; i--){
    inputfactorial *= i;  // = inputfactorial = inputfactorial *i; 
}
console.log(input2 + "!= " + inputfactorial)
console.log("-------------------------------------------");
/*Q3*/
var input = 20;
var temp = "";

for(var i = 1 ; i <= input; i++){
    if(input % i == 0){
    temp += i + ',';   
}
else if (input == i){ // this is not going to work , cause the previous condition will act first!! 
    temp = i ;
} // So this condition have to put it first, like follows.
}
console.log("The factor of " + input + " are " + temp)
///////////////////////////////////////////////////////////
/*Q3*/
var input = 99;

var inputfactors = "The factor of "+ input + " are:" ;

for(var i = 1 ;i <= input; i++){
    if(i == input){ // looking for the last one, can store the last factor itself and can avoid the last comma shows up
        inputfactors += i;
    }
    else{
        if(input % i == 0){
            inputfactors += i + ",";
        }
    }
}
console.log(inputfactors);
console.log("-------------------------------------------");
/*Q4*/

// var input = 5 ;
// var temp = "";

// for(var i = 1 ; i <= input ; i++){
//     temp += "*";
//     // for(var j).....
// }
// console.log(temp)
///////////////////////////////////////////////////////////
/*Q4*/
var input = 4;
var inputsquare = "";

for(var i = 1; i <= input ; i++){
    for(var j = 1 ; j <= input ; j++){  /// this will print all the row, and finish the row will out to act the colunm
        inputsquare += "* "; 
    }
    inputsquare += "\n";
}
console.log(inputsquare);
console.log("-------------------------------------------");
/*Q5!*/
var input = 20 ;
// var temp = "";

// for(var i = 0 ; i <= input ; i++){
//     if(input % input == 0 && input % 1 == 0){
//         console.log(input + " is prime number");
//     } 
//     else{
//         console.log(input + " is  not prime number");
//     }
// }
///////////////////////////////////////////////////////////
/*Q5!*/
var input = 17;
var factornum = 0;

for(var i = 1; i <= input ; i++){
    if(input % i == 0){
        factornum++;
    }
}
if(factornum == 2){
    console.log(input + " is a prime number")
}
else{
    console.log(input + " is not a prime number")
}