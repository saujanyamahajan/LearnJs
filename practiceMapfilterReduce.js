//Given an array of numbers, return a new array with each number squared.

const nums = [1, 2, 3, 4];
const output=nums.map((x)=>x*x);
console.log(output);


//Convert an array of strings to uppercase.
const words = ["hello", "world"];
const output2=words.map((x)=>x.toUpperCase())
console.log(output2);

//Given an array of people objects, return only those above age 18.
const people = [
    { name: "A", age: 17 },
    { name: "B", age: 20 },
  ];
  // Expected: [{ name: "B", age: 20 }]

  const output3 = people.filter((x) => x.age > 18)
  console.log(output3);


  //Count how many times each item appears in an array.
  const fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];
  // Expected: { apple: 3, banana: 2, orange: 1 }

  
  const output4 = fruits.reduce(function(acc, curr){
    acc[curr] = (acc[curr] || 0) + 1;
    return acc;
  }, {})
  console.log(output4);


  //Find the maximum number in an array using reduce.
  const nums1 = [5, 12, 8, 130, 44];

  const output5 = nums1.reduce(function(max, curr){
    if (curr > max) {
      max = curr;
    }
    return max;
  }, nums1[0])
  console.log(output5);

  //Convert an array of numbers into their string equivalents.
  //[1, 2, 3] → ["1", "2", "3"]
const output6= nums.map((x)=>x.toString())
console.log(output6);

//Double the price of all products in a shopping cart.
const cart = [{ item: "Book", price: 100 }, { item: "Pen", price: 20 }];
// Expected: [{ item: "Book", price: 200 }, { item: "Pen", price: 40 }]

const output7 = cart.map((x) => ({ ...x, price: x.price * 2 }))
console.log(output7);
//...x means:
//Take all properties from object x
//Spread them into a new object

//Extract only the names from an array of objects.
const users = [{ id: 1, name: "A" }, { id: 2, name: "B" }];
// Expected: ["A", "B"]

const output8=users.map((x)=>x.name)
console.log(output8);


//Given an array of strings, return their lengths.
const fruit=["apple", "banana", "kiwi"] //→ [5, 6, 4]
const output9 = fruit.map((x) => x.length)
console.log(output9);

//Return only prime numbers from an array.
const prime=[1, 2, 3, 4, 5, 6, 7]// → [2, 3, 5, 7]
const output10=prime.filter((x)=>{
    if(x<2) return false;
    for(let i=2;i<Math.sqrt(x);i++){
        if(x%i===0) return false;
    }
    return true;
});
console.log(output10);

//Filter students who passed (score ≥ 40).
const scores = [{ name: "A", score: 30 }, { name: "B", score: 70 }];
// Expected: [{ name: "B", score: 70 }]
const output11=scores.filter((x)=>x.score>=40);
console.log(output11);


//From a list of words, return only those that start with "a".
const fru=["apple", "banana", "avocado", "kiwi"] //→ ["apple", "avocado"]
const output12 = fru.filter((x) => x.charAt(0) === "a");
console.log(output12);

//Filter out falsy values (false, null, 0, "", undefined, NaN).
const val=[0, 1, false, 2, "", 3]// → [1, 2, 3]
const output13 = val.filter((x) => x);
console.log(output13);


//Calculate factorial of a number using map.
//5 → 120
const factorial = (n) => {
  const arr = Array.from({length: n}, (_, i) => i + 1);
  let result = 1;
  arr.map(x => result *= x);
  return result;
};
const output14 = factorial(5);

//Merge an array of arrays into one array.
const nestedArrays = [[1, 2], [3, 4], [5]]; //→ [1, 2, 3, 4, 5]
const output15 = nestedArrays.flat();
console.log(output15);


//Find the average of numbers.
const numbers = [10, 20, 30]; //→ 20
const output16 = numbers.reduce((sum, num) => sum + num, 0) / numbers.length;
console.log(output16);

//Flatten a nested object array into a single list of values.

const data = [{ items: [1, 2] }, { items: [3, 4] }];
// Expected: [1, 2, 3, 4]
const output17 = data.flatMap(obj => obj.items);
console.log(output17);


//Find the longest word in an array.
const word = ["cat", "elephant", "dog"]; //→ "elephant"
const output18 = words.reduce((longest, word) => word.length > longest.length ? word : longest);
console.log(output18);

//Create a frequency map of characters in a string.
const str = "hello"; //→ { h: 1, e: 1, l: 2, o: 1 }
const output19 = str.split('').reduce((acc, char) => {
  acc[char] = (acc[char] || 0) + 1;
  return acc;
}, {});
console.log(output19);

//Calculate the total salary of employees.
const employees = [
  { name: "A", salary: 1000 },
  { name: "B", salary: 2000 },
];
// Expected: 3000
const output20 = employees.reduce((total, employee) => total + employee.salary, 0);
console.log(output20);
