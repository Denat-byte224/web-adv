// function printNames(){
//     document.write("Denat")
//     document.write("Mati")
//     setTimeout(function(){document.write("Donjeta"); },3000)
//     document.write("Rioni")
// }

// printNames()

var colors = ["red","green","blue","yellow"]

var names = ["Denat","Naron","Mat","Nina"]

function changeBackground(){
    document.querySelector("body").style.background=colors[Math.floor(Math.random()*colors.length)]

}


function changeNames(){
    document.querySelector("p").innerHTML=names[Math.floor(Math.random()*names.length)]

}

setInterval(changeBackground,1000)
setInterval(changeNames,1000)