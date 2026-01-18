var limit = 200;
var count = 0;
for (var i = 1; i <= limit; i++) {
	if (i % 8 == 0) {
		continue;
	}
	if (i % 2 == 0) {
		count++
	}
}
console.log(count)
///////////////////////////////////////////////
var limit = 100;
var count = 0;
for (var i = 1; i <= limit; i++) {
	if (i % 3 == 0 && i % 5 == 0) {
		continue;
	}
	else if (i % 3 === 0 || i % 5 === 0){
		count += i;
	}
}
console.log(count);

///////////////////////////////////////////////
var limit = 200;
var store = ' ';
var count = 0

for (var i = 1; i <= limit; i++) {
	if (i % 6 === 0) {
		store += i + ' ';
		count++
		if (count === 10) {
			break;
		}
	}
}
console.log(store.trim())
///////////////////////////////////////////////
var limit = 300;
var sum = 0;
for (var i = 1; i <= limit; i++) {
	if (i >= 100 && i <= 150) {
		continue;
	}
	sum += i;
}
console.log(sum);
///////////////////////////////////////////////
var limit = 200
var result = ' ';
var count = 0;
for (var i = 1; i <= limit; i++) {
	if (i % 5 === 0) {
		result += i + ' ';
		count++;
	} 
	if (count === 15) {
		break;
	}
}
console.log(result.trim())

///////////////////////////////////////////////
var limit = 200
var count = 0
for (var i = 1; i <= limit; i++) {
	if (i % 6 === 0 || i % 10 === 0) {
		continue;
	}
	if (i % 2 === 0) {
		count++
	}
}
console.log(count)