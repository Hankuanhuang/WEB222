var i = 2015
if(i % 400 == 0){
    console.log( i + " is a leap year")
}
else if (i % 4 == 0 && i %100 != 0){
    console.log( i + " is a leap year either")
}
else{
    console.log( i + " is not leap year at all")
}

var grade = 101

if( grade > 100 || grade < 0){
    console.log( "Invailed input")
}
else if(grade >= 90){
    console.log("You got A " + grade + " awesome")
}
else if(grade >= 80){
    console.log("You still got B " + grade + " , its good")
}
else if(grade >= 70){
    console.log("You got C " + grade + " its fine")
}
else if(grade >= 60){
    console.log("You got D " + grade + " ,and have be careful with your score")
}
else{
    console.log("You got F failed")
}