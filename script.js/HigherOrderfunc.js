//higher order functions

const radius=[3,1,2,4]

//const calculateArea=function (radius){
//    const output=[];
//    for(let i=0;i<radius.length;i++){
//        output.push(Math.PI*radius[i]*radius[i])
//    }
//    return output;
//};
//console.log(calculateArea(radius));
//
//const calculateCircumferance= function(radius){
//    const output=[];
//    for(let i=0;i<radius.length;i++){
//        output.push(Math.PI*2*radius[i])
//    }
//    return output;
//
//};
//console.log(calculateCircumferance(radius));
//
//const calculateDaimeter= function(radius){
//    const output=[];
//    for(let i=0;i<radius.length;i++){
//        output.push(2*radius[i])
//    }
//    return output;
//
//};
//console.log(calculateDaimeter(radius));

const area=function (radius){
       return Math.PI*radius*radius;
};

const daimeter=function (radius){
    return 2*radius;
};

const circumference=function (radius){
       return Math.PI*2*radius;
};
//polyfil for map
const calculate= function(radius,logic){
    const output=[];
    for(let i=0;i<radius.length;i++){
        output.push(logic(radius[i]))
    }
    return output;
};


//console.log(calculate(radius,daimeter));
//console.log(calculate(radius,circumference));
//console.log(calculate(radius,area));

console.log(radius.map(area));
console.log(radius.map(daimeter));
console.log(radius.map(circumference));

