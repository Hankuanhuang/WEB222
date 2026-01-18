var input = 18;
var count = 0;
for (var i = 1; i <= input; i++) {
	if (input % i === 0) {
		count++
		}
	}
if (count === 2) {
	console.log("Is prime");
}
else {
	console.log("Not prime");
}
///////////////////////////////////////////////
//week5-lab3 1.
function log(arr) {
	for (var i = 0; i < arr.length; i++) {  // The arr.length can include all the index which user provided
		console.log(arr[i]) 
	}
}
log(["ken", "sina", "grupreet"]);
		// -- In this practice have three thing to learn, first is the function(invoke function), Second is the lenght.method, Third is the Array[]

///////////////////////////////////////////////
2.
function buildArray(start, end) {
	var result = [];
	for (var i = start; i <= end; i++) {
		result.push(i);
	}
	return result;
}

console.log(buildArray(3, 12));

///////////////////////////////////////////////
3.
function addDollars(arr) {
	return arr.map(function (num) {
		return "$" + num
	});
}

console.log(addDollars([1, 2, 3, 4]));
