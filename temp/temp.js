var mystring = "todayis";

console.log(mystring.length);

var example = "NiceDay";
console.log(example.charAt(0));
console.log(example.charAt(1));
console.log(example.charAt(2));
console.log(example.charAt());


var example1 = "AZaz09";
console.log(example.charCodeAt(0));
console.log(example.charCodeAt(1));
console.log(example.charCodeAt(2));

var mystring0 = "My course are: ";
var mystring1 = "OOP244";
var mystring2 = "WEB222";

console.log(mystring0 + mystring1 + "&" + mystring2);
mystring0 = mystring0.concat(mystring1 ," & ",mystring2);

console.log(mystring0);


var mystring4 = "WEB 222";
// console.log(mystring4.indexOf(4));
// console.log(mystring4.indexOf("W"));
// console.log(mystring4.indexOf(9));

// console.log(mystring4.lastIndexOf("W"));
// console.log(mystring4.lastIndexOf("WEB"));

var Array1 = mystring4.split(' ');
console.log(Array1[0]);
console.log(Array1[1]);
console.log(mystring4.substr(1,3));
console.log(mystring4.toLowerCase());
console.log(mystring4)

var mystring5 = "Seneca";
console.log(mystring5.toUpperCase());
console.log(mystring5.toLowerCase());

var temp = mystring5.toUpperCase();
console.log(temp);

console.log(mystring5.toLowerCase())

var mystring6 = "     kenhuang     ";
console.log(mystring6.length);
var temp1 = mystring6.trim();
console.log(temp1);

console.log(temp1.length);