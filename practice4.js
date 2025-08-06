// //function of add two number
// function addtwonumber(a,b)
// {
//     let sum=a+b;
//     return sum;
// }

// let num1 = Math.round(Math.random()*1000);
// let num2 = Math.round(Math.random()*1000);
// console.log(addtwonumber(num1,num2));

// hoisting
// "use string"
// not declared but it give output
// console.log(sum(10,45));

// function sum(a,b)  {
//     return a+b;
// }

// // in variable it is happenns with only var variable 
// //let and const type variable also have hoisting but not declare by undefind just var
// console.log(a);// undefined
// var x;
// x=10;

// // now try let
// console.log(y) // access b4 intialization that mean it top the declaration but not with undefined

// let y;
// y=10;


// function assigment 
// let add = function (a,b) {
//     let sum= a+b;
//     return sum;

// }

// console.log(add(2,3));

// let add = (a,b) => {
//     let sum=a+b;
//     return sum;
// }
// let num1 = Math.round(Math.random()*1000);
// let num2 = Math.round(Math.random()*1000);
// console.log(add(num1,num2));

// let add = function add(a,b) {
//     let sum=0;
//     for(let i of arguments)
//     sum+=i;
// return sum;
// }

// let num1 = Math.round(Math.random()*1000);
// let num2 = Math.round(Math.random()*1000);
// let num3 = Math.round(Math.random()*1000);
// let num4 = Math.round(Math.random()*1000);
// let num5 = Math.round(Math.random()*1000);
// let num6 = Math.round(Math.random()*1000);
// let num7 = Math.round(Math.random()*1000);
// let num8 = Math.round(Math.random()*1000);
// console.log(add(num1,num2));

//  let add = function addtwonumber(a,b, ...args) {
//     console.log(args);
//     let sum=0;
//     for(let i of args)
//     sum+=i;
// return sum;
// }

//  let num1 = Math.round(Math.random()*1000);
// let num2 = Math.round(Math.random()*1000);
// let num3 = Math.round(Math.random()*1000);
// let num4 = Math.round(Math.random()*1000);
// let num5 = Math.round(Math.random()*1000);
// let num6 = Math.round(Math.random()*1000);
// let num7 = Math.round(Math.random()*1000);
// let num8 = Math.round(Math.random()*1000);
// console.log(add(num1,num2,num3,num4,num5,num6,num7,num8));

// let simpleInterest = (p,, t=2 R) => {return(P*T*R)/100};
//After Default parameter all reamainting parentheses must be empty
// let simpleInterest =(P , T  ,R=10)=>{
//     return(P*T*R)/100;
// };

// console.log(simpleInterest(1000,4,40));
// console.log(simpleInterest(1000,4));

// let parson = {
//     firstname : "rohit",
//     lastname : "mewada",

//     // Getter
//     get fullname()
//     {
//         return parson.firstname + " " + parson.lastname;
//     },

//     //setter
//     set fullname (value)
//     {
//         let name = value.split(" ");
//         this.firstname= name[0];
//         this.lastname = name[1];
//     }
// }

// console.log(parson.fullname);
// parson.fullname = "komal mewada";
// console.log(parson.fullname);

console.log("forman jwiuhu jhwu");