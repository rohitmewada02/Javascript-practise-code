// console.log(`var`);
// let a=2;
// console.log(a);
// let b=40;
// a=20;
// console.log(b,a);

// {
//     let ba=15;
//     console.log(ba);
// }

// // console.log(ba);

// const o=3;
// console.log(o);

// // data type primitive data type
// // `string` , number, boolen, null, undefind
// //#1-string
// let firstname = `rohit`;
// let lastname = `mewada`;
// let fullname = firstname + lastname;

// console.log(firstname);
// console.log(lastname);
// console.log(fullname);

// //#2- number
// let num= 6;
// console.log(num);

// //#3-boolen
// let bool=true;
// bool ? console.log("true") : console.log("false");

// //#4-undefind
// let x;
// console.log(x)

// //#5-null
// let y=null;
// console.log(y)

//non- primitive
//#1-array
// let a=[1,2,3,4,5];
// console.log(a);

// b=[`ajay`,`rohit`,`payal`,`komal`,`priya`];
// console.log(b);

// //#2- object
// let obj = {
//     name:`rohit`,
//     age: 21
// };

// console.log(obj);
 
// #Arithmetic operator
// +,-,*,/,%,++,--

// let num1=10;
// let num2=20;

// console.log(num1+num2);
// console.log(num1-num2);
// console.log(num1*num2);
// console.log(num1/num2);
// console.log(num1%num2);
// console.log(num1++);
// console.log(num1--);
// console.log(++num1);
// console.log(--num1);
// console.log(++num2);
// console.log(--num2);
// console.log(num2--);
// console.log(num2++);

// //# Assignment opertor
// // = ,+=,-=,*=,/=,%=
// console.log(num1=num2);
// console.log(num1+=num2);
// console.log(num1-=num2);
// console.log(num1*=num2);
// console.log(num1/=num2);
// console.log(num1%=num2);

// let a=5;
// console.log(a);
// a+=a;
// console.log(a);
// a-=a;
// console.log(a);
// a*=a;
// console.log(a);
// a/=a;
// console.log(a);
// a%=a;
// console.log(a);

// comparison operator
// ==,===,!==,>,<,<=,>=

// let n1=5;
// let n2=`5`;

// console.log(n1==n2);
// console.log(n1===n2);
// console.log(n1!==n2);
// console.log(n1<=n2);
// console.log(n1>=n2);
// console.log(n1>n2);
// console.log(n1<n2);

// if else stetement
// let number=10;
// if(number>10) {
//     console.log(`you are not vote`);
// }
// else if(number<10) {
//     console.log(`you are vote`)
// }
// else {
//     console.log(`you are definatly vote`)
// }

// switch case
// let weeknumber = 4;
// switch(weeknumber) {
//     case 1:
//         console.log("monday");
//         break;

//     case 2:
//         console.log("tuesday"); 
//         break;
        
//     case 3:
//         console.log("wednesday");
//         break;
        
//     case 4:
//         console.log("friday");
//         break;
        
//     case 5:
//         console.log("saturdat");
//         break;
         
//     case 6:
//         console.log("sunday");
//         break;    
// }

// loops
// //for loop
// for(let i=0; i<10; i++) {
//     console.log(i);

// }

// let num=100;
// for(let i=1; i<=num; i++) {
//     console.log(`${i} * ${i} = ${i*i}`);
//     if(i%10==10) console.log(i);

// }

// while loop
// let i=10;
// while(i>0)  {
//     console.log(`${5*i}`);
//     i--;
// }





const data= document.querySelector('.data').Value;
const button = document.querySelector('.button');
const res = document.querySelector('.res');

button.onclick=function(){
    var f = (data*1.8) +32;
    alert(f);
}
