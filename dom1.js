// // window object
// window.console.log('windw object');
// //alert('window.console.log')
// //window.alert('alert');


// console.log(document);
// console.log(document.body);

// let element = document.getElementsByClassName('.komal')
// console.log(element);

// let elements = document.getElementById('rohit')
// console.log(elements);


// let arr = documnet.getElementsByTagName('div');
// console.log(arr);

// //$0 return the most recently selected element or
// // javascript object ,$0 return the
// // secondmost recently selected one,and so on.
// let item = $0;
// console.log(item);


// // we can selectanything by queryselector
// //#1- class
// let a = document.querySelector('.komal');
// console.log(a);

// //#2-id
// let b = document.querySelector('#rohit');
// console.log(b);

// //#3- tag name
// let c = document.querySelectorAll('a')
// console.log(c);

// let a = document.querySelector('body');
// console.log(a.innerHTML);

// console.log(a.innerText)

// console.log(a.textContent);


// let newElement = document.createElement('h2')  //crete h2
// // add content in h2
// let contant = document.createTextNode('this is hading');
// newElement.appendChild(contant);
// console.log(newElement);


// let parent = document.querySelector('#rohit');

// let newElement = document.createElement("h2") // create h2
// // add contant in h2
//  let contant = document.createTextNode('this is para');
//  newElement.appendChild(contant);

//  parent.appendChild(newElement);


// let parant = document.querySelector('#rohit');
// console.log(parant);

// // create child
// let child = document.createElement('li');
// let content = document.createTextNode('before End');
// child.appendChild(content);

// //as a element we can send our element
// parant.insertAdjacentElement('beforeend',child);


// let child1 = document.createElement('li');
// let content2 = document.createTextNode('before begin');
// child1.appendChild(content2);

// // as a HTML send - using string
// parant.insertAdjacentElement('beforebegin',child1);


// let element = document.querySelector('#rohit');

// element.remove()

// let element = document.querySelector('#rohit')
// element.style.color = '#f04208';
// element.style.backgroundColor = '#205060';

// let element = document.getElementById('rohit');
// element.style.cssText += "color: red; background-color:yellow; border:20px solid black;";

// let element = document.getElementById('rohit');
// element.setAttribute('style', 'color:yellow');

let element = document.getElementById('rohit');
console.log(element.className);
console.log(typeof element.className);

element.className += 'superHead' ;


let elements = document.getElementById('rohit');
console.log(element.classList);
console.log(typeof element.classList);

element.classList.add('superhead');//add
element.classList.remove('superhead');//remove
// toggle - if already than remove else add
element.classList.toggle('superhead');

console.log(element.classList.contains('superhead'));//true
element.classList.toggle('superhead');

console.log(element.classList.contains('superhead'))//flase