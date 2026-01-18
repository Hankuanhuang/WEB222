// var display = "";
// ident_A = 5;

// function someFunction(){
//     ident_B = 15; //This is local variable
//     ident_C = 34;   //This is global variable
//     var ident_A = 0;
//     ident_C++;
//     ident_A = ident_B + ident_C;
//     console.log(ident_A);
// }

// someFunction();

// console.log(ident_A);
// console.log(ident_C);
// console.log(ident_B); //This is caall
////////////////////////////////////////////////////

function program(prog){
    var p = prog;
        function student(name){
                    return "Student name: " + name + ",\nProgram " + p;
        }
        return student;
}

var bsd_student = program("BSD");
var cpa_student = program("CPA");

var john = bsd_student("john Smith");
var dave = cpa_student("Dave Lee");

var dave2 = program("BSD")("jr.Dave Lee");

console.log(john + "\n");
console.log(dave + "\n");
console.log(dave2 + "\n");

////////////////////////////////////////////////////

function program(prog){
    var student = function(name){
        return "Student name: " + name + " \n Progarm: " + prog;
    };
        return student;
}


function program(prog){
    return function(name){
        return "Studnet name: " + name + "\n Program:" + prog;
    };
}
////////////////////////////////////////////////////

//function factory.

function makeAdder(x){
    return function(y){
        return x + y;
    };
}

var add5 = makeAdder(5);
var add10 = makeAdder(10);

console.log(add5(2)); //7
console.log(add10(2)); //12
////////////////////////////////////////////////////
