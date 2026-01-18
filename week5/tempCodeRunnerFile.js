var limit = 150 ;
var count = 0 ;
for( var i = 1 ; i <= limit ; i++){
    if( i % 9 === 0){
        continue;
    }
    if( i % 3 === 0){
        count++;
    }
}
console.log(count)