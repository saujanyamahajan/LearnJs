//"Use strict";

//===================================
//THIS KEYWORD HAS A REFERENCE OF AN OBJ
//===================================

//this in a global space
console.log(this); //global obejct -- window , global

//this inside a func
function x() {
  //the value of strict keyword depends on strict/ non-strict modee
  // non strict mode == window obj
  //strict mode == undefined
  console.log(this); //
}
x();
//this keyword works differently in strict mode and without strict mode

//this is non-strict mode (this substitution )
//if the value of this keyword is undefined or null
//this keyword will be replaced with global obj
//only in non strict mode

//value of this keyword inside a func is undefined but in non strict mode the value of
// this keyword is a global obj

//===================================================

//this keyword value depends on how this is called(window)
x(); //this keyword is called without any reference then the value will be -- undefined
window.x(); // op is window obj

//===================================================

//this inside a object's mothod
//func inside an obj is also known as method
const obj = {
  a: "Saujanya",
  x: function () {
    console.log(obj.a);
  },
};
obj.x;

//call apply bind methods (sharing methods)

const student1 = {
  name: "Saujanya",
  printName: function () {
    console.log(this.name);
  },
};
student1.printName(); //saujanya
const student2 = {
  name: "Satyam",
};
student1.printName.call(student2); //satyam - value of this =student 2

//value of this can be updated using call bind apply methods

//value of this keyword inside a obj is the value of obj
//===================================================

//this inside arrow function

// arrow function dont provide their own this binding
//it retainsthe this value enclosing lexical context

const obj1 = {
  a: "Saujanya",
  x: () => {
    console.log(this);
  },
};
obj1.x(); ///window obj -- this behaves like console.log(this);

const obj2 = {
  a: "Saujanya",
  x: function () {
    console.log(this);
  },
};
obj2.x(); ///saujanya
//================================================

//this inside nested arrow func

const obj3 = {
  a: "x",
  x: function () {
    const y = () => {
      console.log(this);
    };
    y();
  },
};
obj3.x();   /// obj3 gets printed 

//==============================

//this inside DOM
//reference to html