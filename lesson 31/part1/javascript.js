for(var i=0; i<784; i++) {
  console.log("hello");
}

var names = ["Alice", "Bob", "Charlie", "David", "Eve", "Frank", "Grace", "Heidi", "Ivan", "Judy", "Karl", "Liam", "Mia", "Nina", "Oscar", "Pam", "Quinn", "Riley", "Sam", "Tina", "Uma", "Victor", "Wendy", "Xander", "Yara", "Zane","Bob"];

for(var i=0; i<names.length; i++) {
    console.log(names[i]);
}

var numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9,9, 10];

for(var i=0; i<numbers.length; i++) {
    
    var count = 0;
    if (numbers[i] == 9){
        console.log("hello")
    }


}

var p=0;

while(p<10){
    console.log("hello");
    p=p+1;
}

var t = 0;

do {
    console.log("hello");
    t=t+3;
}while(t<10);

var name = "denatkurtishaj";

for(l of name){
    console.log(l);
}