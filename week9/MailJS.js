var elem = document.querySelector("#address");
var addParas = elem.getElementsByTagName("p");

for(var i = 0;i < addParas.length; i++){
    addParas[i].style.backgroundColor = "yellow";
}

var newHeading = document.createElement("h2")  // The document.createElement is the create method
var t = document.createTextNode("This is a heading");
newHeading.appendChild(t)

newHeading.style.color = "blue"
document.body.appendChild(newHeading)


//Example1 (package.23)
var elem = document.querySelector("#d1");
elem.setAttribute("class","notes")

//Example2 (package.23)
document.querySelector("#image").height = "200";
document.querySelector("#image").src="pic.jpg";

document.querySelector("#xy12").innerHTML +="<p style='color:red;" + 
                                            "margin-left: 50px;' " + 
                                            "onclick + 'myOnClick();'>" +
                                            "A paragraph!</p>";