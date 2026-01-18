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

