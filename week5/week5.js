var listTitle = "Student list";
var StudentArr = ["ken","gurpreet","sina","andrez"];

window.onload = function(){
    var tempList = document.querySelector('#title');
    tempList.innerHTML = listTitle;

    var tempArr = document.querySelector('#outputContainer');

    for( var i = 0 ; i < StudentArr.length ; i++){
        tempArr.innerHTML += "<p>" + StudentArr[i] + "</p>"; 
    }
    
};