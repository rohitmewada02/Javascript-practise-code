// console.log("rohit");
// console.log("rohit");
// console.log("rohit");
// console.log("rohit");
// console.log("rohit");

// for( count=1; count<=10; count++) {
//     console.log("rohit");
// }

// calculate sum 1 to n
/*let sum=0;
let n=50;
for ( let i=1; i<=n; i++) {
    sum = sum+i; // sum = 1 + 2 = 3
}
console.log("sum=", sum);
console.log("loop has ended"); */

// while loop
/* let i=1;
while (i<=5) {
    console.log("apna college");
    i++;
} */

// do-while loop-----( atleast one time run)
/*let i=1;
do {
    console.log("i=",i);
    i++;
} while (i<=5); */

// for-of loop ----- (ak ak particle ke liye alag alag use hoga)
/*let str = "rohitmewadarajput";
let size=0;
for (let i of str) {
    console.log("i=",i)
    size++;
}

console.log(" straing size=",size);*/

// for-in loop-------- ( object and array use in this loop)
/*let student = {
    name: "rohitmewada",
    age: 21,
    cgpa: 7.19,
    ispass: true,
};

for (let i in student) {
    console.log(i,"=",student[i]);
}*/

// practise question
// print in 0 to 100
/*let i=0;

for(let i=0; i<=100; i++) {
    // console.log("i=" , i)
    if(i%2===0) {
        console.log("i=" ,i)
    }
}*/

// practise q2
/*let gamenum =25;
let usernum = prompt("guess the game number :")

while (usernum != gamenum) {
    usernum = prompt("you enter wrong number. guess again :");
}

console.log("congratulation, you guessed the right number");*/

/*let obj = {
    item: "per",
    price: 10,
};

console.log(`the cost of ${obj.item} is ${obj.price} rupeces`); // (string interpolation)this is use full and imp
console.log("the cost of", obj.item ,"is",obj.price,"rupice");
 // template literals
 let spacailstring = `this is template literals` ;
 console.log(spacailstring);

 let str = `apna/tcollege`;
 console.log(str.length);*/

 // string
 /*let str = `apnacollege`;
 str = str.toUpperCase();

 console.log(str);*/

//  let str = `    apna    college   `;
//  console.log(str.trim());

//  let str = `12345`;
//  console.log(str.slice(1,4));// last value print nhi hota hai

// let str1 = `apna`;
// let str2 = `college` ;

// let res = str1.concat(str2);
// console.log(res);
 
/*let str = `hello` ;
console.log(str.replace("h","y"));

console.log(str.charAt(2));*/

let str1 = "rohit";
let str2 = "rajput" ;
let str3 = `@`

let res = str1.concat(str2);
let t = str3.concat(res)
console.log(t);