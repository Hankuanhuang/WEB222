var myList = ["Apple","Orange","Pears","Banana"];

window.onload = function(){
    var listContainer = document.querySelector("#outputList");
    var myListString = "<ul>";

    for(var i = 0 ; i < myList.length; i++){
        myListString += "<li>" + myList[i] + "</li>"
    }

    myListString += "</ul>"

    listContainer.innerHTML = myListString;
};