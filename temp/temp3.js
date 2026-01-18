String.prototype.return = function() {
    var rev = '';
    for(var i = this.length-1; i >= 0 ;i--)
        rev += this[i];
        return rev;
}

var myString = "WEB222";
console.log(myString.return());
//// this is a property that can maket the new function base on the code, that means is create a function like a method.
//syntex: string.prototype."FunctionNewName" = function(){...}  {...} <- is the code in here
//print out syntex: VariableName.FunctionNewName()

// Array in JavaScript can make a Variable and store mutiples datatype in this Array
// Array is a high level, list-like data structure

// Array Example

var arrName1 = [11, 15, 20, 'blue', 90, 34.21]; // This how to create a Array 
var arrName2 = []; //This is how to create a empty Array

var arrName3 = []; // This is a empty Array
arrName3[2] = "Green"; // make the this Array in 2 quantity, and assign a green char to this array, is this important 

// .lenght property //
// syntax = arrayName.length
console.log(arrName1.length);  //output = 6
console.log(arrName2.length);  //output = 0 , cause is a empyt Array
console.log(arrName3.length);  //output = 3 , cause is the commit above
// Above this the .length object, this object can count the quantity of Array

console.log("-----------------------------------------");

// .push & .unshift method //
// syntax = arrayName.push() || arrayName.unshift(); ()<- have to be the new Entry
var colors = ["red", "orange", "yellow", "green"]; //caution: character have to add "", '', ``
colors.push("gold");
colors.unshift("blue");

console.log(colors);
// a string have to add "";

console.log("-----------------------------------------");

// .pop & .shift method //
// syntax = arrayName.pop() || arrayName.shift; ()<- don't need to add any thing in the parenthesis
var colors = ["red", "orange", "yellow", "green"];
colors.pop();
colors.shift(); //remove the first one
console.log(colors);
// So push and pop, unshift and shift

console.log("-----------------------------------------");

// .concat() method //
// syntax = arrayName.concat(anotherArray,....)
var colors = ["red", "orange", "yellow", "green"];
var colors1 = ["purple", "blue", "black", "white"];

var newArray = colors.concat(colors1);
console.log(newArray); 
// .concat method have to create a new Array to store two Arrays in the there
console.log("-----------------------------------------");

// .join() method //
// syntax = arrayName.join(),  the ()<- can add a space, symbol, ex. $ ^ & .....
var newColors = ["white", "black","gray","blue","orange"];
console.log(newColors);
console.log(newColors.join()); // If there is nothing will be the default comma.  It is different output from above case
console.log(newColors.join("+"));
console.log(newColors.join("&"));

// .reverse() method //
// syntax = arrayName.reverse()
var newColors = ["white", "black","gray","blue","orange"];
console.log(newColors); // Nothing will change, cause not include the method yet
console.log(newColors.reverse()); /// This method will change the future's variable in newColors
console.log(newColors); // will reverse too.

// .sort method //
// Syntax = arrayName.sort();
// after sort method the order will be the ASCII's order
var array1 = ["Red", 2, "Green", "15", "Blue", 101, "Yellow"];
var array2 = [99, 2, 38, 15, 66, 101, 200];

// console.log(array1.sort(),array2.sort());
// console.log();
console.log(array1.sort().join(", "), "|", array2.sort().join(", "));

// .slice method //
// Syntax = arrayName.slice(index1,index2)
// index1:start, index2:end
var newColors = ["white", "black","gray","blue","orange"];
var subclrs = newColors.slice(1,3)

console.log(newColors);
console.log(subclrs); // The slice method will slice the part and add to a new variable, and only shows the 1 and 2, cause end at 3

// for loop in Array //
var colors = ["Pink", "Red", "Orange", "Blue"]; //intinilze the Array

function showArray1(myColors){ // here is the function
    var message = "function showArray1()\n\n";
    for(var i = 0 ; i < myColors.length; i++){
        message += myColors[i] + "\n"; // store the each element in the message variable
    }
    console.log(message);
}
showArray1(colors) // here is call the function and take the parameters form the colors[];

// for each in Array //

var colors = ["Pink", "Red", "Orange", "Blue"]; //intinilze the Array

function showArray2(myColors){
    var message = "function showArray2()\n\n";
    myColors.forEach(function(element){ // forEach method "E" have to be capital
        message += element + '\n';
    });
    console.log(message);
}
showArray2(colors)
/// Above ideas for loop and for Each methods are  not really hard but have to remeber 

