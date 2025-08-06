// console.log("hello")

// const reactangle = {
//     length:2,
//     breadth:4,

//     draw : function(){
//         console.log("drawwing reactangle");
//     },
//     area: function() {
//         console.log(`Area of reactangle: ${reactangle.length * reactangle.breadth}`);
//     }
// }

// console.log(reactangle.length);
// console.log(reactangle.breadth);
// reactangle.draw();
// reactangle.area();

//Factory Function is a function which produces object when we  called it
// function createreactangle() {
//     const reactangle = {
//              length:2,
//              breadth:4,
        
//              draw : function(){
//                  console.log("drawwing reactangle");
//              },
//              area: function() {
//                  console.log(`Area of reactangle: ${reactangle.length * reactangle.breadth}`);
//              },
//          };
//          return reactangle;
    
// } 

// let reactangle1 = createreactangle();
// console.log(reactangle1.lenght);

//Foctory Function is a function which produce object when we called it
// function creatRectangle (len,bre) {
//     return  Rectangle = {
//         length:len,
//         breadth:bre,

//         drew : function() {
//             console.log("drawing reactangle");
//         },

//         area : function() {
//              console.log(`Area of reactangle: ${Rectangle.length * Rectangle.breadth}`);
//          },
//     };
    
// }

// let Rectangle1 = creatRectangle(5,6);
// let rectangle2 = creatRectangle(9,8);
// let rectangle3 = creatRectangle(1,2);
// console.log(rectangle2.length);
// rectangle2.area();

// function employee(name,age,colony,street) {
//     this.name= name;
//     this.age= age;

//     this.address = {
//         street,
//         colony,
//     }
// }

// let emp1 = new employee("harshit", 98,"rohit");
// console.log(emp1.name);
// console.log(emp1.age);
// console.log(emp1.address.colony);

// function rectangle(length,breadth) {
//     const rectangle = {
//         length,
//         breadth,

//         draw: function() {
//             console.log("drawing rectangle");
//         },
//     }
//     return rectangle;
// }

// let rectangle1 = rectangle(10,20);
// // add property in object
// rectangle1.area = rectangle1.length * rectangle1.breadth;

// console.log(rectangle1.area);
// console.log(rectangle1.breadth);
// console.log(rectangle1.length)
// console.log(rectangle1);
// console.log(rectangle1.draw);

// // now remove properties from object
// delete rectangle1.area;
// console.log(rectangle1);

// // primitive make cocy
// let a=10;
// let b=a;

// a++;
// console.log(a);
// console.log(b);

// //refrence point memory location
// let c = {value:10};
// let d=c;

// c.value++;
// console.log(c.value);
// console.log(d.value);


// //for in loop 
// const employee = {
//     name:"rohit",
//     age:21,

//     adreess: {
//         street:22,
//         colony: "nandanagar",
//         district: "indore" ,
//     }
// }

// for(let war in employee) {
//     console.log(war,employee[war]);
// }

// for(let war in employee.adreess) {
//     console.groupCollapsed(war,employee.adreess[war])
// }

// // for of loop
// let array = ["myname","is","rohit","patel"];

// for(let arr of array) {
//     console.log(arr)
// }
// let i = [110,13,15];
// for(let key of i) {
//     console.log(i);
// }

// const reactangle = {
//     length:2,
//     breadth:4,

//     draw: function() {
//         console.groupCollapsed(`area of rectangle: ${reactangle.length * reactangle.breadth}`);

//     },
// };

// if ("length" in reactangle) {
//     console.log("length property exists in rectangle");
// } else {
// console.log("absent");
// }

// console.log(reactangle);

// const duplicate = {};
// for(let key in reactangle) {
//     duplicate[key]= reactangle[key];
// }

// console.log(duplicate);



let src = {
    a:10,
    b:20,
    c:30
};

let dost = object.assign({},src)
console.log(dost);

src.a++;

console.log(dost);


const rectangle = {
    len:3,
    bre:4,
    draw: function() {
        console.log(`drwaing rectangle`);
    },
};

console.log("rectangle");
const duplicate = {...rectangle};
console.log(duplicate);
