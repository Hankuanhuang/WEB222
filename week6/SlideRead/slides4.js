var step = 1;
var limit = 10;

var randoNum = Math.random(); // This line will just give only 0-1 number

var randoNum = Math.floor(Math.random()*(limit - step + 1)) + step
console.log(randoNum);
// This is the RandomNumber formula

////////////////////////////////////////////////////
// Part 2 creating object(literal Notation)

var person1 = {"name":"ken","age":30}

var person2 = {
    name:"sina",
    age:26,
    talk:function(){
        console.log('I am '+ this.name +", and I'm " + this.age + " year old.")
    }
}
person2.talk()

var person2 = {
    name: "Steve",
    age:24,
    talk: function(){
        console.log(this)
    }
}

// console.log(person1)
person2.talk()
////////////////////////////////////////////////////
//Creatin Object(Function Constructor)

function Person(name, age){
    this.name = name;
    this.age = age;
}

Person.prototype.show = function(){
    console.log(`My name is ${this.name}, and I'm ${this.age} years old.`)
}
var person3 = new Person("Bob",50);
var person4 = new Person("ken",27);
var person5 = new Person("grupreet",20);
person3.show();
person4.show();
person5.show();

////////////////////////////////////////////////////
//example 1
function Person(name,age){
    this.name = name;
    this.age = age;
    console.log(this)
}

Person.prototype.show = function(){
        console.log("my name is" + this.name +" , and I'm" + this.age + "year old.");
};

Person('steven', 30);
console.log(Person.age);

//example 2
function Person(name,age){
    this.name = name;
    this.age = age;
    console.log(this)
}

Person.prototype.show = function(){
        console.log("my name is" + this.name +" , and I'm" + this.age + "year old.");
};

var person3 = new Person("Andrez", 22);
console.log(person3.name)
console.log(person3.age)

////////////////////////////////////////////////////
// Dynamically adding properties

var person4 = {}; // create an empty object ; then dynmaically add properties and methods

person4.name = "james";
person4.age = 49;
person4.show = function(){
    console.log(`my name is ${this.name} and I'm ${this.age} year old.`)
}
person4.show()
////////////////////////////////////////////////////
//User define Objects(advanced)

function Person(name,age){
    var name = name;
    var age = age;


return {setName: function(newName){name = newnName;},
        getName: function(){return name;},
        setAge:  function(newAge){age = newAge;},
        getAge:  function(){return age;} };
}

var person1 = Person("lynn",28);
var myName = person1.getName();
console.log(myName)

person1.setAge(20);
console.log(person1.getAge());
////////////////////////////////////////////////////
//prototypal inheritance
//example1
var rectangle1 = {
    width: 10,
    height: 15,
    show: function(){
        console.log(`dimensions: ${this.width} x ${this.height}`)
    }
};
var rectangle2instance = Object.create(rectangle1);

rectangle2instance.width = 30;
rectangle2instance.height = 10;

rectangle2instance.show();

//The retangle2 inherited to retangle1
////////////////////////////////////////////////////
//example 2
var rectangle1 = {
    width: 10,
    height: 15,
    show: function(){
        console.log('dimensions:' + this.width + "x" + this.height);
    }
};

function rectangle2(){
    this.width = 20;
    this.height = 25;
}

rectangle2.prototype = rectangle1
var rectangle2instance = new rectangle2();

rectangle2instance.show();
////////////////////////////////////////////////////
// JS OOP Example

var subject = {
    code:"",
    desc:"",
    prog: [],
    info:{}
};

var web222 = Object.create(subject);
web222.code = 'web222';
web222.desc = 'Web Programming Principles';
web222.prog = ['CPD','CPA'];
web222.info = { hours: 4, url:' https://ict.senecacollege.ca/course/web222 ' };

var btc140 = Object.create(subject);
btc140.code = 'BTC140';
btc140.desc = 'Critical Thinking and Writing';
btc140.prog = ['BSD', 'IFS'];
btc140.info = { hours: 3, url:'https://ict.senecacollege.ca/course/ btc140' }

var ipc144 = Object.create(subject);
ipc144.code = 'IPC144';
ipc144.desc = 'Introduction to Programming Using C';
ipc144.prog = ['CPD', 'CPA', 'CTY'];
ipc144.info = { hours: 5, url: 'https://ict.senecacollege.ca/course/ipc144' };

var bti220 = Object.create(subject);
bti220.code = 'BTI220';
bti220.desc = 'Internet Architecture and Development';
bti220.prog = ['BSD'];
bti220.info = { hours: 4, url:' https://ict.senecacollege.ca/course/bti220' };

// All subjects

var all = [web222,bti220,ipc144,btc140];
var totalHours = 0;

for (var i = 0; i < all.length ; i++){
    totalHours += all[i].info.hours;
    console.log(all[i]);
};

console.log("Total hours is " + totalHours);


