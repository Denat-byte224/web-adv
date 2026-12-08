var names = ["Naron", "Mat", "Denat", "Rion", "Nina"];

console.log(names);

console.log(names[0]);

console.log(names[1]);

console.log(names[2]);

// Add a new name to the end of the array

names.push("Rion");

console.log(names);

// Remove the last name from the array

names.pop();

console.log(names);

// Add a new name to the beginning of the array

names.unshift("Nina");

console.log(names);

// Remove the first name from the array

names.shift();

console.log(names);

// Get the length of the array

console.log(names.length);

// Get the index of a name in the array

console.log(names.indexOf("Mat"));

// Check if a name is in the array

console.log(names.includes("bllllll"));

console.log(names.includes("Nina"));

var numbers = [1, 2, 3, 4, 5];

// Add the var numbers in console.log

console.log(numbers);

console.log(numbers.reverse());

numbers.sort();

console.log(numbers);

var list1 = [1, 2, 3, 4, 5];

var list2 = [6, 7, 8, 9, 10];

var rezultati = list1.concat(list2);

console.log(rezultati);

console.log(Math.floor(Math.random() * 10));