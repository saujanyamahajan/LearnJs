//DEBOUNCING
let counter = 0;
const getData = (a, b, c, d) => {
  console.log("fetching data..", counter++);
};

const doSomeMagic = function (fn, d) {
  let timer;
  return function () {
    let context = this,
      arg = arguments;
    console.log(arg);

    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(context, arg);
    }, d);
  };
};

const betterFunc = doSomeMagic(() => getData(1, 2), 300);
betterFunc(1, 2, 3, 4);
