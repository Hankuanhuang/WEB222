/*Problem 1*/
function log(strings){
    strings.forEach(str => console.log(str));
} 
log(["hello","world","This is lab3 week3"]);
console.log("-------------------------------------------");

/*Problem 2*/
function buildArray(start,end){
    const result = [];
    for(let i = start ; i <= end ; i++){
        result.push(i);
    }
    return result;
}
console.log(buildArray(5,10));
console.log("-------------------------------------------");

/*Problem 3*/

    function addDollar(number){
        return number.map(num => `$${num}`);
    }
    console.log(addDollar([1,2,3,4]));
console.log("-------------------------------------------");
