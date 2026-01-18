function createAccumulator(value) {
   value += n;
    return value;

}

var add = createAccumulator(10);
console.log(add(1)); // returns 11
console.log(add(2))