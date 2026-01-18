function log(stringsArray){
    for (let i = 0 ; i < stringsArray.length; i++){
        console.log(stringsArray[i]);
    }
}
let anim = ["dog","cat","lion","wolf"];
log(anim);

///////////////////////////////////////////////////////

function buildArray(start,end){
    let arr = []
    for(let i = start;i <= end; i++){
        arr.push(i);
    }
    return arr;
}
console.log(buildArray(5,15));
// console.log(buildArray(1,10).join (","))

///////////////////////////////////////////////////////
function addDollars(arr){
    return arr.map(item =>"$"+ item)
}
console.log(addDollars([10,20,30,40]));