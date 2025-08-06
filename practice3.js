// // math object
// // properties
// //#1- eluler Number
// console.log(Math.E);

// //#2-PI
// console.log(Math.PI);

// //#3-LOG2E
// console.log(Math.LOG2E);

// // methods
// //#1- Round
// console.log(Math.round(12.79));
// console.log(Math.round(3.6));

// //#2-ceil
// console.log(Math.ceil(12.79));

// //#3-Floor
// console.log(Math.floor(12.39));

// //#4-Rondom
// console.log(Math.random())

// //#5-min
// console.log(Math.min(10,12));

// //#6-max
// console.log(Math.max(10,12));

// //#7-pow
// console.log(Math.pow(5,2));

// //Returning a random integer between two bounds 
// // LowerBound -40
// // UpperBound -100
// console.log(Math.round(Math.random()*(100 -40))+40);


//data object
// let date = Date(); // Data in a string formate
// console.log(date);

// date = new Date();
// console.log(date)

// date = new Date(10);
// console.log(date)

// date= new Date(2002,7,14);
// console.log(date);

// date= new Date("2002,8,14");
// console.log(date);

// date = new Date("2002-08-14T11:55:21Z");
// console.log(date);
// console.log(date.toString());
// console.log(date.toDateString());
// console.log(date.toTimeString());
// console.log(date.toISOString());
// console.log(date.toUTCString());
// console.log(date.toJSON());
// console.log(date.toLocaleDateString());
// console.log(date.toLocaleString());
// console.log(date.toLocaleTimeString())

// // get Methods
// console.log(date.getFullYear());
// console.log(date.getDay());
// console.log(date.getMonth());
// console.log(date.getHours());
// console.log(date.getMinutes());
// console.log(date.getSeconds());

// // set value
// let birthday = new Date();
// console.log(birthday);

// birthday.setFullYear(2002);
// console.log(birthday);

// birthday.setMonth(7);
// console.log(birthday);

// birthday.setDate(14);
// console.log(birthday);



// date = new Date(2002,7,14);
// console.log(date);

// there are string object can be created by new keyword and string constractor
// let str =  ("My Name is rohit");
// console.log(str);
// console.log(typeof str);

// // properties string
// //#1- length
// console.log(str.length)

// //#2-lowecase
// console.log(str.toLowerCase());

// //#3-UpperCase
// console.log(str.toUpperCase());

// //#4- at
// console.log(str.charAt());

// //#5-charcodeAt
// console.log(str.charCodeAt());

// //#6- startwith
// console.log(str.startsWith("My"));

// //#7-endwith
// console.log(str.endsWith("rohit"));

// //#8-replace
// console.log(str.replace("rohit","komal"));

// let a ="            r   oh   it  "
// //#9- trim
// console.log(a);
// console.log(a.trim());

//tempete litral msg
// let name = "Rohit Mewada";
// let message =
// ` 
//     My name

//     is 
//     rohit
//     `;
//     console.log(message);

// arrayintro
// let arr = [1,2,3,4,5,6];
// console.log(arr);

// //Iterate by for-of loop
// for(let val of arr) {
//     console.log(val);
// }

// let arr = [1,2,3,4,5,6];
// console.log(arr);

// //insertion at beginning of array
// arr.unshift(10);// strat
// console.log(arr);

// // insertion at end of array
// arr.push(9);// end
// console.log(arr);

// // insertion at middle in array
// arr.splice(3,0,100);
// console.log(arr);

// searching in array
// let arr = [1,2,5,4,7];
// console.log(arr);

// console.log(arr.indexOf(7));
// console.log(arr.indexOf(40));

// console.log(arr.includes(5));
// console.log(arr.includes(50));

//searching in object
// let objarray = [
//     {
//         no:1,
//         name:`rohit`
//     },
//     {
//         no:2,
//         name:`mewada`
//     }
// ]

// console.log(objarray);

// console.log(objarray.includes({no:1,name:"rohit"}));

// // for this we use callback function
// let obj = objarray.find((obj) => obj.name === "rohit");

// console.log(obj);

// let arr = [1,2,3,4,5];
// console.log(arr);

// //remove at beginning of array
// arr.shift();
// console.log(arr);

// // remove at end of arrray
// arr.pop();
// console.log(arr);

// arr.splice(1,1);
// console.log(arr);

// three ways
//#1- arr -[]
// let arr = [1,2,34,5];
// console.log(arr);

// let arr1 = arr;

// arr= []
// console.log(arr);// empty
// console.log(arr1);

// //#2- length =0
// let arr2 = arr1;
// arr1.length=0;
// console.log(arr2);
// console.log(arr1);

// //#3-splice
// let array = [1,5,6,8,9];
// console.log(array);

// array.splice(0,array.length);
// console.log(array);

// combine two array
// let first = [1,2,3,4];
// let second = [4,3,2,1];

// console.log(first,second);

// let combine = first.concat(second);
// console.log(combine);

// let arr =[12,3,4,5];

// let newarr = arr.slice();
// console.log(newarr);

// newarr = arr.slice(0,-1);
// console.log(newarr);

// newarr = arr.slice(2,5);
// console.log(newarr);


// // combine two array
// let first = [1,2,3,4,5];
// let second = [4,3,2,1];

// let combine = [...first, ...second];
// console.log(combine);

// let first = [1,2,3,4];
// first.forEach(element => console.log(element));

// let first =[1,2,3,4,5];
// let joined = first.join('_');
// console.log(joined);

// let msg = "my name is rohit";

// let arr =msg.split(" ");
// console.log(arr);

// arr.forEach(e =>console.log(e));

// let first = [1,2,3,4];

// let reverse = first.reverse();
// console.log(reverse);

// let arr = [10,20,30,3,344,44,32,2];

// arr.sort();
// console.log(arr); // this sort function sort as a string

// // so we have to sort by callback function
// let sortarray = arr.sort((a,b) => a-b);
// console.log(sortarray);

// let arr = [1,3,344,235,23,35,2,4,24,2,2,545,45,43,4,43,3,4];

// // filter which value are greater than 4 and divde by 4
// let ans = arr.filter(value=>value>4 && value %4 ===0);
// console.log(ans);

// let arr = [1,3,344,235,23,35,2,4,24,2,2,545,45,43,4,43,3,4];

// // mapping each number to its corresponding square
// let obj = arr.map(val => val*val);
// console.log(obj);

// let arrSquare = arr.map(val => {return{element : val}});
// console.log(arrSquare)

// let arr = [1,2,3,4,5];
// let sum = arr.reduce((totalSum,val)=> totalSum+val,0);
// console.log(sum);

// let arr = [1,2,3,4,5,6];
// let chain = arr.filter(val =>val>2) .map(num =>num*num).filter(val=>val&1);
// console.log(chain)

// let obj1 = {
//     no : 1,
//     name : "rohit"
// };

// let obj2 = {
//     no:2,
//     name:"mewada"
// };

// let obj = Object.assign(obj1,obj2);
// console.log(obj);

// const maxSpeed = {
//     car:300,
//     bike:60,
//     airplane:100,
//     motercycle:200,
//     rocket:8*60*60
// };

// const sortable = Object.fromEntries(
//     Object.entries(maxSpeed).sort(([,a],[,b])=>a-b)
// );

// console.log(sortable);

let link = document.querySelectorAll('a');
let thirdlink = link[2];

thirdlink.addEventListener('click',function(event) {
    event.preventDefault();
    console.log('maga aya,acha laga')
}); 