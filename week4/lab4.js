// an array of course objects
var courses = [
{ code: 'APC100', name: 'Applied Professional Communications', hours: 3, url:'http://www.senecacollege.ca/' }, //0
{ code: 'IPC144', name: 'Introduction to Programming Using C', hours: null, url: 'https://scs.senecac.on.ca/~ipc144/' },//1
{ code: 'ULI101', name: 'Introduction to Unix/Linux and the Internet', hours:4, url: 'https://cs.senecac.on.ca/~fac/uli101/live/' },
{ code: 'IOS110', name: 'Introduction to Operating Systems Using Windows', hours: 4, url: 'https://cs.senecac.on.ca/~fac/ios110' },
{ code: 'EAC150', name: 'College English', hours: 3, url: null }
];


// prototype object for creating student objects
var student = {
name: "",
dob: new Date(),
sid: "",
program: "",
gpa: 4.0,
toString: function () {
return 'Student info for ' + this.name + ': born on ' + this.dob.toLocaleDateString() +', student id ' + this.sid + ', program ' + this.program + ', current GPA ' + this.gpa;
}
};


// var temp =[""];
// var temp = courses.splice(-1, 1);
// // console.log(temp)
// // console.log("The element was removed");
// // console.log(courses)

// var IBC233 = Object.create(courses)

var deleted = courses.pop();
let arr = [];
let obj0 = {code: 'IBC233', name: 'iSeries Business Computing', hours: 23, url:'http://www.senecacollege.ca/' }
let obj1 = {code: 'OOP244', name: 'Introduction to Object Oriented Programming', hours: 12, url:'http://www.senecacollege.ca/' }
let obj2 = {code: 'WEB222', name: 'Web Programming Principles', hours: 15, url:'http://www.senecacollege.ca/' }
let obj3 = {code: 'DBS201', name: 'Introduction to Database Design and SQL', hours: 17, url:'http://www.senecacollege.ca/' }

console.log("Adding new course object into the array (course)");

courses.push(obj0);
courses.push(obj1);
courses.push(obj2);
courses.push(obj3);

console.log(courses)
var tHours = 0;
for (let i = 0 ; i < courses.length; i++){
    tHours += courses[i].hours;
}
console.log("\nThe total is " + tHours +  " hours")


var student1 = Object.create(student);
student1.name = "Ken";
student1.dob = new Date(1997,12,6);
student1.sid ="12345678";
student1.program = "CPA",
student1.gpa = 7.0;

var student2 = Object.create(student);
student2.name = "Gurpeet";
student2.dob = new Date(2005,12,8);
student2.sid ="98765432";
student2.program = "CPA",
student2.gpa = 4.0;

var student3 = Object.create(student);
student3.name = "Sina";
student3.dob = new Date(1998, 10, 12);
student3.sid ="459245343";
student3.program = "CPA",
student3.gpa = 100000.0;

var student4 = Object.create(student);
student4.name = "Andrez";
student4.dob = new Date(1998, 10, 12);
student4.sid ="4526432";
student4.program = "CPA",
student4.gpa = 4.0;

var arr1 = [student1,student2];

arr1.push(student3);
arr1.push(student4);

console.log (arr1)

function showStudents(item, index){
    console.log(index + ":" + item.toString());
}
console.log("\n\n**** Task 2 ****\n\nStudent objects in the array(students):")
arr1.forEach(showStudents);

