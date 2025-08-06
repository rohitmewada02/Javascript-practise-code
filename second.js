// conditional statement

/*let age=18;

if (age>15) {
    console.log("you are votted")
}

if (age>10) {
    console.log("you are goodboy")
}

if (age<18) {
    console.log("you are not vote")
}

// if syntax
let mode= "dark" ;
let color;

if (mode === "dark") {
    color=("black");
}

if (mode === "light") {
    color=("white");
}

console.log(color);

// if-else statement
let modes= "light";
let colors;

if (modes === "dark") {
    colors="balck";
}
else {
    colors="white"
}

console.log(colors);

if (age>=15) {
    console.log("vote");
}else {
    console.log("note vote")
} */

// odd & even 
// let num=20;

// if (num % 2 === 0) {
//     console.log(num, "is even");
// } else {
//     console.log(num,"is odd");
// }

// else-if 
/*let mode = "dark";
let color;

if (mode === "dark") {
    color ="black";
} else if (mode === "blue")  {
    color ="blue";
} else if (mode === "pink" ) {
    color ="pink";
} else {
    color= "white";
}

console.log(color);

if (mode=== "dark") {
    console.log(mode);
} */

// conditiosal statement
// let age =18;

// let result = age >=16 ? "adalt" : "not adalt"; // simpler ,compact if-else
// console.log(result);

let num = prompt("enter a number")

if (num % 5 === 0) {
    console.log(num,"is a multiple by 5");
} else {
    console.log(num,"is not a multiple by 5")
}

let score = 75;
let grade;

if (score>=90 && score<=100) {
    garde="A";
} else if (score>=70 && score<=90) {
    grade="B";
} else if (score>=60 && score<=70) {
    grade="C";
} else if (score>=50 && score<=60) {
    grade="D";
} else if (score>=0 && score<=50) {
    grade="F";
}

console.log("according to your score,your grade was : ",grade);