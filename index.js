// console.log("Hello Java Script!")
// console.log(1+2)
// a = 4;
// b = 3;
// console.log (a + b);



// Template Literals
// let pen = 10;
// let pencil = 5;
// let output = "The total price is : " + ( pen + pencil) + " Ruppes."
// The help of TEmplate liteals
// let output = `The total price is : ${pen+pencil} Rupees.`;
// console.log(output);


// OPERATORS IN JAVA SCRIPT.

// Arithmetic Operators
// let a = 10;
// let b = 5;
// console.log(a+b);
// console.log(a-b);
// console.log(a*b);
// console.log(a/b);
// console.log(a%b);
// console.log(a**b);



// Unary Operators

// let a = 5;
// console.log(a++); //5
// console.log(++a); //7



//Assignment Operators
// ye esme left ki value right me chali jati hai 
// let a = 5;
// let b = 10;
// b = a;
// console.log(b)



// Coparision Operetor

// let age = 18;
// console.log(age <= 18);



// conditional statement :

// if statement :
// let age = 18;

// if (age >= 18) {
//     console.log("vote");
// }

// let firstname = "ankit"
// if (firstname == "Ankit"){
//     console.log("Welcome ", (firstname))
// }


// practice Q1

// let color = "yellow";
// if(color == "red"){
//     console.log("Stop ! red");
// }
// if(color == "yellow"){
//     console.log("slow down  color is yelow");
// }
// if(color == "green"){
//     console.log("goo color is yelow");
// }

// else if Satement 

// let marks = 32;
// if (marks >= 80) {
//     console.log("A+");
// } else if (marks >= 60){
//     console.log("A");
// } else if (marks >= 33){
//     console.log("B")
// } else if (marks < 33){
//     console.log("F");
// }



// else Statement

// let age = 17;
// if (age >= 18){
//     console.log("You can vote");
// }
// else {
//     console.log("You Cannot vote")
// }

// let color = "white"
// if (color === "red"){
//     console.log("Stop!")
// } else if  (color === "yellow"){
//     console.log("Slow Down")
// } else if (color === "green") {
//     console.log("Go")
// } else {
//     console.log("broken" )
// }

// practice Q2

// let size = "S"

// if (size === "XL"){
//     console.log("250 ₹")
// } else if (size === "L"){
//     console.log("200 ₹")
// } else if (size === "M"){
//     console.log("100 ₹")
// } else if (size === "S"){
//     console.log("50 ₹")
// } else {
//     console.log("NOT AVIALEBLE!")
// }


// NESTED statement

// let marks = 88;

// if (marks >= 33){
//     console.log("Pass");
//     if (marks >= 80){
//         console.log("O Grade");
//     } else {
//         console.log("A Grade");
//     }
// } else {
//     console.log("Better luck next time !");
// }



// LOGICAL OPERATORS

// 1 AND  jb dono value true hogi tab hi output true aayga 
// 2 OR    esme ager koi ek value bhi true hui to output bhi true aajyaga
// 3 NOT   ye values ko ulta kr deta hai true < flase , false ko true .


// let marks = 80;
// if (marks >= 33 && marks >= 80){
//     console.log("Pass")
//     console.log(A+)
// } else {
//     console.log("not show ");
// }



// Practice q1
// let str = "apple";

// if((str[0] === "a") && (str.length > 3)){
//  console.log("This is a GOOD STRING")
// } else {
//     console.log("THIS STr IN NOT GOOD STR")
// }
   

// let color = "green"

// switch (color) {
//     case "red":
//         console.log("stop")
//         break;
//         case "yellow":
//         console.log("slow down")
//         break;
//         case "green":
//         console.log("go")
//         break;
//         default:
//         console.log("not working")
// }



// JavaScript mein switch statement ek control flow statement hai,
//  jiska use tab kiya jata hai jab aapko ek hi variable ya expression 
// ki value ko kai alag-alag options (cases) ke saath compare karna ho.


// let days = 5;

// switch (days) {
//     case 1:
//         console.log("monday");
//         break;
//         case 2:
//             console.log("tuesday");
//             break;
//             case 3: 
//             console.log("wednesday");
//             break;
//             case 4:
//                 console.log("thursday");
//                 break;
//                 case 5:
//                     console.log("friday");
//                     break;
//                     case 6:
//                         console.log("suterday");
//                         break;
//                         case 7:
//                             console.log("sunday");
//                             break;
// }

// ye sare concept alert ke hai 

// alert("this is alert !!")
//  console.warn("this is a warning msg !!")
// console.error("this is a error msg !!")

// ye sare concepts prompt ke hai ..!!

// let myname = prompt("Enter your name please : ");
// console.log(myname);


// let firstname = prompt("Enter your first name : ");
// let lastname  = prompt("Enter your last name : ");
// let msg = ("welcome" + firstname + lastname + "!");
// alert(msg);


// practice Qs

// let num = 20;

// if (num % 10 == 0) {
//     console.log("this is good !!");

//   }  else {
//         console.log("this is bad");
//     }


// practice Qs
// let fullname = prompt("Enter your Name : ");
// let age = prompt("Enter your age : ");

// alert(fullname + " is " + age + " year old !!" );

// practice Qs
// let Quarter = 5;
//  switch (Quarter) {
//     case 1:
//     console.log("jnuary , february , march");
//     break;
//     case 2:
//         console.log("April , may , june");
//         break;
//         case 3:
//         console.log("july , agust , september");
//         break;
//         case 4 :
//         console.log("October , November , December");
//         break;
//         default :
//         console.log("NO more Quarter !!!")
//  }


// practice Qs

// let str = "bananana";

// if ( (str[0] === 'a' || str[0] == 'A' ) && (str.length > 3) ) {
//     console.log("This is a golden string !!");
// } else {
//     console.log("This is a not golden string !!")
// }



// let a = 5;
// let b = 9;
// let c = 13;

// if (a > b) {
//     if(a > c){
//         console.log(a,"is largest");
//     } else {
//         console.log(c," is largest");
//     }
// } else {
//     if (b > c){
//         console.log(b,"is largest")
//     } else{
//         console.log(c,"is largest")
//     }
// }