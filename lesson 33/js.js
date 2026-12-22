function validation() {
var name = document.getElementById("name").value;
var age = document.getElementById("age").value;
var city = document.getElementById("city").value;

var Validname = checkField('name',/^[A-Za-z]+$/.test(name))
var validage = checkField('age',/^[0-9]/.test(name))
var validcity = checkField('city',city !=="")


return Validname&&validage&&validcity
}


function checkField(id,isValid){
     if(isValid){
        document.getElementById(id+"_error").style.visibility="hidden";
        document.getElementById(id).style.borderColor="black";
     }else{
        document.getElementById(id+"_error").style.visibility="visible";
        document.getElementById(id).style.borderColor="red";
     }
     return isValid

}