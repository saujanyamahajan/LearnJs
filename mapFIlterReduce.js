//MAP FILTER REDUCE
const arr=[5,2,1,3];

// double - 10,4,2,6
//triple - 13,6,3,9
//binary - "101","1","10","110"


//MAP - transforming(iterating over) each and every value in an array

function double(x){
return x*2;
}
function triple(x){
    return x*3; 
}
function binary(x){
   return x.toString(2);
}   
const output=arr.map(binary)
const output1=arr.map(function binary(x){
    return x.toString(2);
 });
 const output2=arr.map((x)=>{
    return x.toString(2);
 });
 const output3=arr.map((x)=>x.toString(2));
//console.log(output)
//console.log(output1)
//console.log(output2)
//console.log(output3)

//FILTER

const odd = arr.filter((x) => x % 2 !== 0)
//console.log(odd)

const isSmaller=arr.filter((x)=>x<4)
//console.log(isSmaller)


//REDuCE -- iterate over an array to give a single value like sum or max

function findSum(arr){
 let sum =0;
 for(let i =0;i<arr.length;i++){
    sum=sum+arr[i];
 }
 return sum;
}
console.log(findSum)//gives you func
console.log(findSum(arr))//gives you sum

const output4=arr.reduce(function(acc,curr){
    acc=acc+curr;
    return acc;
},0);
console.log(output4);





function findMax(arr){
    let max =0;
    for(let i =0;i<arr.length;i++){
        if(arr[i]>max){
       max=arr[i];
        }
    }
    return max;
   }
   console.log(findMax(arr))

   const output5=arr.reduce(function(max,crr){
    if(crr>max){
        max=curr;
    }
    return max;
   },arr[0]);

   console.log(output5);

   const people = [
    { name: "Alice", lastName: "Smith", age: 25 },
    { name: "Bob", lastName: "Jones", age: 32 },
    { name: "Boba", lastName: "Jones", age: 32 },
    {name: "Bib", lastName: "Jones", age: 4 },
  ];

const output6=people.map((x)=>x.name+" "+x.lastName)

console.log(output6);

 //obj that gives age of each person
const output7=people.reduce(function(acc,curr){
    if(acc[curr.age]){
        acc[curr.age]=++acc[curr.age];
    }else{
        acc[curr.age]=1;
    }
    return acc
},{})

console.log(output7)

//obj with people whose age is greater than 30
//chaining of function

//sol 1
const output8=people.filter((x)=>x.age>30).map((x)=>x.name)

console.log(output8)


//sol 2 (using reduce)
const output9 = people.reduce(function(acc, curr){
    if (curr.age > 30) {
        acc.push(curr.name);
    }
    return acc;
}, []);

console.log(output9)
