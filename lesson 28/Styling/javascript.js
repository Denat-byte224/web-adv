var button1 = document.getElementById("btn1");
var button2 = document.getElementById("btn2");

var title = document.getElementById("title");

button1.onclick = function() {
    title.style.color = "red";
    title.style.fontSize = "50px";
    title.style.fontFamily = "Arial";
    title.style.textAlign = "center";
    title.style.textDecoration = "underline";
    title.style.textTransform = "uppercase";
    title.style.width = "100%";
    title.style.height = "100px";
    title.style.backgroundColor = "yellow";
}

button2.onclick = function() {
    
    title.style.display = "none";



}