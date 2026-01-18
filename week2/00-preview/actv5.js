var input = 17;
var num = 0;

for(var i = 0; i <= input; i++){
    if(input % i === 0){
        num += 1;
    }
}

if(num > 2){
    console.log(input +" is not a prime number");
}
else{
    console.log(input + " is a prime number");
}

console.log("-------------------------------------------------");

// var input5 = 5;
// var numInput5factors = 0;

// for(var j = 1; j <= input5 ; j++){
//     if(input % j == 0){
//         numInput5factors++;
//     }
// }

// if(numInput5factors == 2){
//     console.log(input5 + " is a prime number");
// }else{
//     console.log(input5 + " is not a prime number");
// }