var colors = ["Pink", "Red", "Orange", "Blue"]; //intinilze the Array

function showArray2(myColors){
    var message = "function showArray2()\n\n";
    myColors.forEach(function(element){
        message += element + '\n';
    });
    console.log(message);
}
showArray2(colors)