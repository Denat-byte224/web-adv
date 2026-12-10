
var x = 5;

if (x > 3) {
    console.log("x is greater than 3");
}else {
    console.log("x is less than or equal to 3");
}

var input = document.getElementById("11");
var btn = document.getElementById("btn1");
var h1 = document.getElementById("h1");



btn.onclick = function() {
    h1.innerHTML = input.value;
}   

    var number1 = document.getElementById("12");
    var number2 = document.getElementById("13");
    var sum = document.getElementById("btn2");
    var h2 = document.getElementById("h2");

    sum.onclick = function() {
        
        h2.innerHTML = parseFloat(number1.value) + parseFloat(number2.value);;
    }

   

