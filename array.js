/*let marks = [97,87,45,33,80];
console.log(marks);
console.log(marks.length); // proparty

let heros =["ironman","thor","halk","spardarman","shaktiman"];
console.log(heros);

for(i=0; i<heros.length; i++) {
    console.log(heros[i]);
}

let citys = ["indore","bhopal","dehli","mumbai","akodia"];

for (let city of citys) {
    console.log(city);
    console.log(city.toUpperCase());
}*/

// queation
/*let marks = [85,97,44,37,76,60]

let sum = 0;

for (let val of marks) {
    sum+= val;
}

let avg =sum/marks.length;
console.log(`avg marks of the class = ${avg}`);

let items = [250,645,300,900,50];

let i=0;
for (let val of items) {
    console.log(`value at index ${i} = ${val}`);
    let offer = val/10;
    items[i] = items[i]-offer;
    console.log(`value after offer = ${items[i]}`);
    i++;
}
for (let i=0; i<items.length; i++) {
    let offer = items[i]/10;
    items[i] = items[i]-offer;

}

console.log(items);*/

// push array
// let fooditems = ["potato","tameto","burger","pizza"];
// fooditems.push("chips","materpanir","panir")

// console.log(fooditems);

// pop array
/*let fooditems = ["potato","tameto","burger","pizza"];

console.log(fooditems)
let deleteditems = fooditems.pop();
console.log(fooditems);
console.log(deleteditems);

console.log(fooditems.toString());*/

/*let marvalheros = ["spederman","ironman","thor"];
// let dcheros = ["superman","badman"];

// let heros = marvalheros.concat(dcheros);

// console.log(heros);

marvalheros.unshift("antman");

console.log(marvalheros);

marvalheros.shift();

console.log(marvalheros);*/


// let marvalheros = ["spederman","ironman","thor","antman","dr,stanat"];

// console.log(marvalheros);
// console.log(marvalheros.slice(1));

/*let arr =[1,2,3,4,5,6,7];

arr.splice(2,2,101,102);

console.log(arr);

// add element
arr.splice(2,0,101);
console.log(arr);

// delete element 
arr.splice(2,1)
console.log(arr);

// replace element
arr.splice(3,2,202);
console.log(arr);*/

let company = ["bloomberg","microsoft","uber","google","ibm","netflix"];


console.log(company);

company.shift();
console.log(company);


company.splice(2,1,"ola");

console.log(company);

company.splice(6,0,"amozon")
console.log(company);

