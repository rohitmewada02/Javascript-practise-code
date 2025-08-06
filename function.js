/*function myfunction () {
    console.log("apnacollege");
    console.log("rohitmewada");
}

myfunction();
myfunction();

function name (msg) //parameter -> input
{
    console.log(msg)
}

name("i love java"); //arguments

function sum(a,b) {
    console.log(a+b);
}

sum(4,5);

function s (x,y)// local variable -> scope
 {
    u=x+y;
    return u;
}

let val = s(1,2);
console.log(val);*/

// arrow function
// => ---> arrow function
/*function sum (a,b) {
    return a+b;
}
// modern javascript
const arrowSum = (a,b) => {
    console.log(a+b);
};

function mul (a,b) {
    return a*b;
}
const arrowmul = (a,b) => {
    console.log(a*b);// return a*b bhi kar sakte hai
};

const printhello = () => console.log("hello");*/

// question
/*function countvowels (str) {
    let count = 0;
    for(let char of str) {
        if (
            char=== "a" ||
            char=== "e" ||
            char=== "i" ||
            char=== "o" ||
            char=== "u"
        ) {
            count++;
        }
    }
    console.log(count);
}

// q2
const countvol = (str) => {
    let count = 0;
    for(let char of str) {
        if (
            char=== "a" ||
            char=== "e" ||
            char=== "i" ||
            char=== "o" ||
            char=== "u"
        ) {
            count++;
        }
    }
    console.log(count);
}*/

// foreach ------>  this is higher order function(it is use in val,arr,idx)  it use parameter and return

/*let arr = [1,2,3,4,5];

arr.forEach((val) => { // for at each value
    console.log(val);
})

let array = ["dehli","mumbai","pune"];

array.forEach((val,idx,arr) => {
    console.log(val.toUpperCase(),idx,arr);
})*/

// qu 1
/*let arr = [1,2,3,4,5];

arr.forEach((val) => { // for at each value
    console.log(val*val);
}); */

/*let nums = [1,2,3,4,5,6,7];

let newarray = nums.map((val) => {
    return val *2
})

console.log(newarray);

let newarr = nums.filter((val)=> {
    return val%2===0; // any condition apply !==,>,< ,-,+,=
})
console.log(newarr);*/

// reduce array-----> one word output

/*let arr = [1,2,3,4];

const output=arr.reduce((res,curr) => {
    return res+curr; // code curr > res ? res : curr 
})

console.log(output); */

//qu 1
let arr = [87,99,92,78,65,100];

 let ans = arr.filter((val) => {

    return val >90 ;
})

console.log(ans);

// que 2

let n = prompt("enter a numner");

let array = [];

for(let i=1; i<=n; i++) {
    array[i-1]=i;
}

console.log(array);

let output=array.reduce((res,curr) => {
    return res+curr;
})

console.log(output);

let input=array.reduce((res,curr) => {
    return res*curr;
})

console.log(input);