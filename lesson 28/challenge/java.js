
var button1 = document.getElementById("btn1");
var button2 = document.getElementById("btn2");
var button3 = document.getElementById("btn3");

var square = document.getElementById("square");
var circle = document.getElementById("circle");
var triangle = document.getElementById("triangle");

button1.onclick = function() {
    square.style.display = "block";
    circle.style.display = "none";
    triangle.style.display = "none";
};

button2.onclick = function() {
    circle.style.display = "block";
    square.style.display = "none";
    triangle.style.display = "none";
};

button3.onclick = function() {
    triangle.style.display = "block";
    square.style.display = "none";
    circle.style.display = "none";
};

