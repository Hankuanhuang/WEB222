// let input = 122;
// if(input % 2 === 0){  /// use === is a good habit in js
//     console.log("This number is even");
// }
// else{
//     console.log("This number is odd");
// }
// ///////////////////////////////////////////////////
// var input2 = 10;
// var temp = '';
// for(i = 1 ; i <= 10; i++){
//     temp += (i +",");
// }
// console.log(temp.trim());
// ///////////////////////////////////////////////////
// var input3 = 10;
// var temp = '';
// for(i = 1; i <=10 ; i++){
//     if(i === input3){
//         temp += i;
//     }
//     else{
//         temp += i + ',';
//     }
// }
// console.log(temp)
///////////////////////////////////////////////////
// var input4 = -234;
// if(input4 === 0){
//     console.log(input4 + " is zero");
// }
// else if(input4 < 0){
//     console.log(input4 + " is a negative number");
// }
// if(input4 > 0){
//     console.log(input4 + " is a positive number");
// }
///////////////////////////////////////////////////
// var input5 = 10; // This is the wrong answer
// var temp5 = '';
// for(var i = 1 ; i <= input5 ; i++){
//     temp5 += 5*i;
//     console.log(temp5);
// }
///////////////////////////////////////////////////
// for(var i = 1; i <= input5 ;i++){
//     console.log("5 * " + i +" = "+(i * 5))
// }
///////////////////////////////////////////////////
// var sum = ''; // This is not allow, beacuse '' is a string not a actual "number"
// var sum = 0; // Have to understand the datatype is a number or a string
// for(var i = 1; i <= 100 ; i++){
//     sum +=i;
// }
// console.log(sum)
// ///////////////////////////////////////////////////
// var input = 30;
// var num = '';
// for(var i = 1; i <= input ; i++){
//     if( i % 3 === 0){
//         num += i + ',';
//     }
// }
// console.log(num.slice(0,-1))
// ///////////////////////////////////////////////////
// var limit = 50;
// var sumEven = 0;
// for(var i = 0 ; i <= limit; i++){
//     if(i % 2 === 0){
//         sumEven += i;
//     }
// }
// console.log(sumEven)
// ///////////////////////////////////////////////////
// var final = 5;
// var temp = 1;
// for(var i = 1 ; i <= final ; i++){
//     temp *=i
// }
// console.log(temp)
// ///////////////////////////////////////////////////
// var final1 = 10;
// for(var i = 1 ; i <= final1; i++){
//     console.log( i +"^" + 2+" = " +(i * i) )
// }
///////////////////////////////////////////////////
var final2 = 100;
var temp1 = '';
for(var i = 1 ; i <= final2 ; i++){
    if(i % 3 == 0 && i % 5 == 0){
        temp1 += i+ " ";
    }
}
console.log(temp1.trim());
///////////////////////////////////////////////////
var limit = 200 ;
var sumSeven = 0 ;
for( var i = 1 ; i <= limit ; i++){
    if( i % 7 === 0){
        sumSeven += i
    }
}
console.log(sumSeven)
///////////////////////////////////////////////////
var limit = 100;
var countOdd = 0;
for(var i = 1; i <= limit; i++){
    if( i % 2 !=0){ // have to caution the odd or the even
        countOdd += 1;
    }
}
console.log(countOdd);
///////////////////////////////////////////////////
var limit = 120;
var result = '';
for(var i = 1 ; i <= limit ; i++){
    if(i % 4 === 0 && i % 6 ===0){
        result += i + ' ';
    }
}
console.log(result.trim())
///////////////////////////////////////////////////
var n = 8;
var factorial = 1;
for(var i = 1 ; i <= n ; i++){
    factorial *= i
}
console.log(factorial)
///////////////////////////////////////////////////
var limit = 100;
var sumOdd = 0;
for(var i = 1; i <= limit ; i++){
    if( i % 2 !== 0){
        sumOdd += i;
    }
}
console.log(sumOdd)
///////////////////////////////////////////////////
var limit = 200;
var countNine = 0;
for(var i = 1 ;i <= limit; i++){
    if( i % 9 === 0){
        countNine += 1;
    }
}
console.log(countNine)
///////////////////////////////////////////////////
var limit = 20;
var result = '';
for(var i = 2 ; i <= limit ; i++){
    if(i % 2 === 0){
        console.log(i +"^"+ 2+ "=" + (i*i))
    }
}
///////////////////////////////////////////////////
var n = 7;
var limit = 10;
for(var i = 1 ; i <= limit; i++){
    console.log("7*" + i + "=" + (7*i))
}
///////////////////////////////////////////////////
var input = 99;
var temp = '';
for(var i = 1 ; i <= input ; i++){
    if(81 % i === 0){
        temp += i+ ",";
    }
}
console.log("The factors of " + input + " are: "+ temp.slice(0,-1))
///////////////////////////////////////////////////
var input = 5;
var line = '';
for( var i = 1; i <= input; i++){
  for(var j = 1 ; j <= input; j++){
    line += " * ";
  }
  line += "\n"
}
console.log(line)
///////////////////////////////////////////////////
var limit = 100;
var sumFive = 0;
for(var i = 1 ; i <= limit; i++){
    if( i % 5 == 0){
        sumFive += i;
    }
}
 console.log(sumFive) // This question is asking the total of the number divide by 5
///////////////////////////////////////////////////
var limit = 120;
var count = 0;
for( var i = 1 ; i <= limit; i++ ){
    if( i % 4 == 0 || i % 6 == 0){
        count++
    }
}
console.log(count)
///////////////////////////////////////////////////
var limit = 50;
var result = '';
for( var i = 1 ; i <= limit ; i++){
    if(i % 3 != 0){
        result += i + (" ");
    }
}
console.log(result.trim()) //want to recvied the all number not divisible by 3
///////////////////////////////////////////////////
var limit = 300;
var sum = 0;
for(var i = 1 ; i <= 300; i++){
    if(i % 3 == 0 && i % 5 ==0){
        sum += i;
    }
}
console.log(sum)
///////////////////////////////////////////////////
var limit = 100;
var result = '';
for(var i = 1 ; i <= limit ; i++){
    if(( i % 4 == 0 || i % 7 == 0 ) && !(i % 4 == 0 && i % 7 == 0)){
        result += i + " ";
}
}
console.log(result.trim())
///////////////////////////////////////////////////
var limit = 100;
var sumEven = 0;
for(var i = 1 ; i <= limit; i++){
    if ((i % 2 == 0) && !(i % 10 == 0)){
        sumEven += i
    }
}
console.log(sumEven)
var limit = 100;
var sumEven = 0;
for(var i = 1 ; i <= limit; i++){
    if(i % 10 == 0){
        continue;
    }
    if (i % 2 == 0){
        sumEven += i;
    }
}
console.log(sumEven)
///////////////////////////////////////////////////
var limit = 200;
var sum = 0;
for(var i = 1 ; i <= limit; i++){
    if(i % 4 === 0 || i % 9 === 0){
        continue;
    }
    sum += i;
}
console.log(sum)
///////////////////////////////////////////////////
var limit = 30;
var oddLine = '';
var evenLine = '';
for( var i = 1 ; i <= limit; i++){
    if( i % 2 === 0){
        evenLine += i + ' ';
    }
    else{
        oddLine += i + ' ';
    }
}
console.log("odd: " + oddLine.trim())
console.log("even: " + evenLine.trim())

///////////////////////////////////////////////////
var limit = 150 ;
var count = 0 ;
for( var i = 1 ; i <= limit ; i++){
    if(( i % 3 === 0) && !( i % 9 === 0)){
        count++
    }
}
console.log(count)

var limit = 150 ;
var count = 0 ;
for( var i = 1 ; i <= limit ; i++){
    if( i % 9 === 0){
        continue;
    }
    if( i % 3 === 0){
        count++;
    }
}
console.log(count)

///////////////////////////////////////////////////
var limit = 100;
var sumEven = 0;
var sumOdd = 0;
for(var i = 1 ; i <= limit ; i++){
    if(i % 2 === 0){
        sumEven += i;
    }
    else{
        sumOdd += i;
    }
}
console.log("sumEven = " + sumEven)
console.log("sumOdd = " + sumOdd)
console.log("Difference = " + (sumEven - sumOdd))