// //CALLBACK FUNC

// //functions are first class citizens
// //functions that can be passed as
// // an argument to other functions, returned from other functions, and assigned to a variable.
// // this process is known as call back function

// // jS is synchonous and single threaded language

setTimeout(function () {
  //set time is a asnychronous func
  console.log("timer");
}, 5000);
function x(y) {
  //it upto x when its wants to call y   this is callback
  console.log("x");
  y();
}
x(function y() {
  console.log("y");
});

setTimeout(() => {
  console.log("time");
}, 5000);

const func = () => {
  console.log("time");
};

setTimeout(func,4000)

// //Blocking the main thread
// //if x is a heavy opertaion and it takes a lot of time in execution then it blocks the main thread (ie the callstack)
// // and execution of other function also stops
// //this is known as main thread blocking
// //to avoid this we should use async ops

// //power of callbacks

// //deep about event listners

// document.getElementById("clickMe").addEventListener("click", function xyx() {
//   console.log("clicked");
// });

// // closures demo with event listeners
// //Q - how many time btn clivked
// let count = 0;
// document.getElementById("clickMe").addEventListener("click", function xyx() {
//   console.log("clicked", count++);
// });
// // with closure (as count is global variable above)
// function attachEventListener() {
//   let count = 0;
//   document.getElementById("clickMe").addEventListener("click", function xyx() {
//     console.log("clicked", count++);
//   });
// }
// attachEventListener();
// //scope demo with event listeners

// //garbage collection and removeEventListeners
// // use removeEventListeners explicit in order to free up the memory so that the garbage collector can collect the var
// // that are not in use any more
// //call stack is empty but attachEventListener is not freeing up the memory
// // good to to removeEventListeners to free up the memory used by closures

// setTimeout(function x() {
//   console.log("x");
// }, 5000);

const sum = (a, b) => {
  return a + b;
};
const sum2 = (a, b) => a + b;

const outerFucn = (innerFunc, x) => {
  console.log("outerFucn");
  innerFunc();
  return x + 2;
};

function a() {
  console.log("a-inner");
}
console.log("xyz");
console.log(sum(1, 4));

outerFucn(a, 2);

// xyz
// 5
// outerFucn
//a-inner
