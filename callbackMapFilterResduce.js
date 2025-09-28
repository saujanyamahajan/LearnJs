
// Purpose: Returns a new array with elements that pass the test (condition).
//Callback function signature:

// (element, index, array) => boolean


const numbers = [1, 2, 3, 4, 5, 6];

const even = numbers.filter((num, index) => {
  return num % 2 === 0; // keep only even numbers
});

console.log(even); // [2, 4, 6]

//=================================================

// Purpose: Returns a new array with results of applying a function to every element.
// Callback function signature:

// (element, index, array) => newElement

const numbers1 = [1, 2, 3, 4];

const squares = numbers1.map((num, index, arr) => {
  return num * num;
});

console.log(squares); // [1, 4, 9, 16]

//===============================================

// Purpose: Reduces array to a single value (accumulation).
// Callback function signature:

// (accumulator, element, index, array) => newAccumulator

const numbers2 = [1, 2, 3, 4];

const sum = numbers2.reduce((acc, num, index, arr) => {
  return acc + num;
}, 0); // initial value = 0

console.log(sum); // 10



// filter() → returns subset of array

// map() → returns same size array, but transformed

// reduce() → returns a single value