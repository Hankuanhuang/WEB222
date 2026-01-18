// var anObject= {str:"some text", id :5};
// var num = 1234

// console.log(anObject);
// console.log(typeof anObject)
// console.log(typeof num)
// //////////////////////////////////////////////

// var student = { name:"ken", program:"CPA", semester:2}
// var str = "Student info:\n\n";

// for(var x in student){
//     str += x + ":" + student[x]+"\n";
// }


// console.log(str);
//////////////////////////////////////////////

//while loop

// var text = "";
// var i = 0;

// while(i<10){
//     text += "\n"+ "The number is " + i++;
    
// }
// console.log(text);

//////////////////////////////////////////////

// var i = 10;

// do{
//     console.log("week " + i++)
// }while(i<15)
//////////////////////////////////////////////

function square(num){
    return num * num
}
console.log("The square of 7 is " + square(7))
//////////////////////////////////////////////

function cube(num){
    number1 = num * num * num
    return number1;
}
console.log("The cube of 3 is " + cube(3));
//////////////////////////////////////////////

function addNumber(){
    var sum = 0;
    for(var i = 0; i < arguments.length; i++){
        sum += arguments[i];
    }
    return sum;
}

console.log(addNumber());//0
console.log(addNumber(2,6,8));//16
console.log(addNumber(2,6,8,10)); //26
//////////////////////////////////////////////

