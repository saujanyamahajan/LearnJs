let multiply1 = function (x, y) {
  console.log(x * y);
};

let multiply = function (x) {
  return function (y) {
    console.log(x * y);
  };
};


let multiplyByTwo1 = multiply1.bind(this, 2);
multiplyByTwo1(3); //6

let multiplyByThree1 = multiply1.bind(this, 3);
multiplyByThree(3); //6



let multiplyByTwo = multiply(2);
// multiplyByTwo =  function (y) {
//    console.log(2* y);
//};
multiplyByTwo(3); //6


let multiplyByThree = multiply(3);
multiplyByThree(3); //6


multiply(3)(3);