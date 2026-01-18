function countCheckboxes(){
    let checkboxes = document.querySelectorAll('#myForm input[type="checkbox"]');

    let count = 0;


checkboxes.forEach(box =>{
    if (box.checked){
        count++;
    }
});

alert("You selected " + count + " phone`s brand.")
document.getElementById("myForm").submit();


}