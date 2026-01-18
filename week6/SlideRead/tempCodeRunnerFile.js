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
