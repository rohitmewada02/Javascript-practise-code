/*
//-----------> dom manupulation---------->
// dom id print-------> document.getElementById("")
console.dir(document.getElementById("#heding"));
console.log(document.getElementById("#heding"));

let head2 = document.getElementById("#heding2")
console.dir(head2);
console.log(head2);

let head3 = document.getElementById("#heding3");
console.dir(head3);
console.log(head3);


// dom class print ---------> document.getElementByClassName("");
let heading = document.getElementsByClassName(".heading");
console.dir(heading);
console.log(heading);

// dom tag print ---------> document.getElementByTagName("")
let para = document.getElementsByTagName("p");
console.dir(para);
console.log(para);

// dom quert print --------> document.queryselector("myid,myclass,tag")---------return only first letter
let print = document.querySelector("p");
console.dir(print);

// dom all query print _------> document.querysekectorall("myid/myclass/tag")---------return all 
let prints = document.querySelectorAll("p");
console.dir(prints);


let first = document.querySelector("p"); // tagName use this proparties
console.dir(first);
console.log(first);


let first = document.querySelector("div"); // innertext and innerHTML proparties are the use
console.dir(first.innerText ="abc"); // .innerText/.innerHTML/.Inner,italic,bold,
let heading = document.querySelector("h2")
console.dir(heading.innerText="rohit")
*/

// q 1

//  let h2 = document.querySelector("h2");
//  console.log(h2.innertext);
//  console.dir(h2.innerText);

//  h2.innerText = h2.innerText + "from apna college student";

 // q2

 let divs = document.querySelectorAll("div")
//  console.dir(divs[0]);//[1],[2]
// divs[0].innerText = "new unick value 01";
// divs[1].innerText = "new unick value 02";
// divs[2].innerText = "new unick value 03"

let idx=1;
for (div of divs) {
    div.innerText = `new unick value ${idx}`;
    idx++;
}