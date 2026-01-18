// var input = 81;
// var i;
// var result = "The factors of " + input + " are " ; //result is variable, but can store more values

// for(i = 1; i <= input; i++){ //nesting loop
//     if(input % i == 0){
//         result += i+ ","; //result is store the string
//        }
// }
// console.log(result);
console.log("-------------------------------------------------")

var input3 = 81 ;

var input3factors = " the factors of " + input3 + " are: ";

    for(var j = 1; j <= input3 ; j++){ 
        if(j == input3){
            input3factors += j;
        }else{
            if(input3 % j == 0){
                input3factors += j + ", ";
            }
        }
    } 
    console.log(input3factors);