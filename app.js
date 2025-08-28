// // //assignment java script

// // // 1. Ask the user to enter their age. If the age is less than 13, display 'Child'; if between 13 and 19,
// // //  display 'Teenager'; otherwise display 'Adult'.

var age = prompt("Enter your age:");
if (age < 13) {
    console.log("Child");
}   else if (age >= 13 && age <= 19) {
    console.log("Teenager");
}                   
else {
    console.log("Adult");
}
// // 2.Write a program that asks the user to enter a number. If the number is divisible by both 2 and 3,
// //  show 'Divisible by both'. Otherwise, show 'Not divisible by both'

var number = prompt("Enter a number:");
if (number % 2 === 0 && number % 3 === 0) {
    console.log("Divisible by both");
}   else {
    console.log("Not divisible by both");
}   
// // // 3.Create a program that asks the user for a password. If it matches 'saylani123', show 'Access
// // //  Granted', otherwise show 'Access Denied'.

var password = prompt("Enter the password:");
if (password === "saylani123") {
    console.log("Access Granted");
}   else {
    console.log("Access Denied");
}       
// // // 4. Ask the user to enter two numbers. Display the larger number using an if…else statement.
var num1 = prompt("Enter the first number:");
var num2 = prompt("Enter the second number:");  
if (num1 > num2) {
    console.log("The larger number is: " + num1);
}   else {
    console.log("The larger number is: " + num2);
}   

// // 5. Create an array of 5 colors. Display the first and last color from the array in an alert.

var colors = ["Red", "Blue", "Green", "Yellow", "Purple"];
alert("First color: " + colors[0] + "\nLast color: " + colors[colors.length - 1]);
    
// 6.. Make an array of fruits with 3 items. Add one more fruit at the end using .push() and show the
//  new array in console.
var fruits = ["Apple", "Banana", "Orange"];
fruits.push("Mango");   
console.log(fruits);

 

//7.Write a program that removes the first element of an array of city names and then prints the
//  updated array
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta"];
cities.shift();
console.log(cities);    
//8.Create an array of numbers [10, 20, 30, 40, 50]. Use .splice() to remove the middle number (30)
//  and display the array.

var numbers = [10, 20, 30, 40, 50];
numbers.splice(2, 1); // Removes the element at index 2 (30)
console.log(numbers);
//9. Make an array [100, 200, 300, 400, 500]. Use .slice(1, 4) and show the result in the console.

var nums = [100, 200, 300, 400, 500];
var slicedNums = nums.slice(1, 4); // Extracts elements from index 1 to 3
console.log(slicedNums);
   

// //10. Ask the user to enter 3 subjects’ marks. Store them in an array. Calculate the total and average
//  using array values and display it.

var marks = [];
for (var i = 1; i <= 3; i++) {
    var mark = parseFloat(prompt("Enter marks for subject " + i + ":"));
    marks.push(mark);
}   
var total = marks.reduce((acc, curr) => acc + curr, 0);
var average = total / marks.length;
console.log("Total Marks: " + total);
console.log("Average Marks: " + average);

// //11. Write a program that asks the user for a month number (1–12). Use if…else if statements to
//  display the season ('Winter', 'Spring', 'Summer', 'Autumn').

var month = parseInt(prompt("Enter month number (1-12):"));
if (month === 12 || month === 1 || month === 2) {   
    console.log("Winter");
}   else if (month >= 3 && month <= 5) {
    console.log("Spring");
}   else if (month >= 6 && month <= 8) {
    console.log("Summer");
}   else if (month >= 9 && month <= 11) {
    console.log("Autumn");
}               
else {
    console.log("Invalid month number");
}
//12.. Create a loop that prints all even numbers from 2 to 20 in the console.

for (var i = 2; i <= 20; i += 2) {
    console.log(i);
}
    //13.Use a for loop to display each element of the array ['Ali', 'Sara', 'Ahmed', 'Ayesha'].
var names = ['Ali', 'Sara', 'Ahmed', 'Ayesha'];
for (var i = 0; i < names.length; i++) {
    console.log(names[i]);
}
    //14. Write a program that asks the user to enter a number and then displays its multiplication table
//  using a loop (up to 10).
var num = parseInt(prompt("Enter a number to display its multiplication table:"));
console.log("Multiplication Table of " + num + ":");                
for (var i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + (num * i));
}
//15.. Create an array [2, 4, 6, 8, 10]. Use a for loop to calculate the sum of all numbers and print it.
var arr = [2, 4, 6, 8, 10];
var sum = 0;    
for (var i = 0; i < arr.length; i++) {
    sum += arr[i];
}
console.log("Sum of all numbers: " + sum);
// 16.. Ask the user to enter a name. If the name is 'Alice' or 'Bob', show 'Welcome!'. Otherwise, show
//  'You are not authorized.'
var name = prompt("Enter your name:");
if (name === "Alice" || name === "Bob") {
    console.log("Welcome!");
}
else {
    console.log("You are not authorized.");
}
// 17. Write a program that uses nested if statements to check if a number is positive and also even. If
//  both are true, display 'Positive Even'. If only positive, display 'Positive Odd'. Otherwise show
//  'Negative number'.

var number = parseInt(prompt("Enter a number:"));
if (number >= 0) {
    if (number % 2 === 0) {
        console.log("Positive Even");
    } else {
        console.log("Positive Odd");
    }
}   else {
    console.log("Negative number");
}   

// // 18.. Create an array ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry']. Use .splice() to insert 'Mango' at
//  the 2nd index and show the new array

var fruits = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry'];
fruits.splice(2, 0, 'Mango'); // Inserts 'Mango' at index 2
console.log(fruits);        
