document.querySelector("#xy12").innerHTML +=
                                            "<p style='color:red; margin-left:10px;' onclick='myOnClick();'>A paragraph!</p>";

function myOnClick() {
    alert("You clicked the paragraph!");
}
