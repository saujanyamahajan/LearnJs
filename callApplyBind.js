//THIS  -- CALL BIND  APPLY

let name={
    first:"saujanya",
    last:"mahajan",
}

let name2={
    first:"satyam",
    last:"shubham",
}

let printName= function(hometown,state){
    console.log(this.first+" "+this.last+"=>"+hometown+","+state);
}

//func borrowing
//envoke a func directly by passing in the reference which pts to this keyword
printName.call(name2,"new delhi","delhi")
printName.call(name,"nodia","UP")


//apply 
//same as call
// 2nd argument is passed as an arraylist that needs to be passed as arguments to the func
printName.apply(name,["nodia","UP"])


//bind
//same as call
// it gives you a copy which can be evoked later 
//rather than dirctly envoking where ever we are this code 
let printFullName=printName.bind(name,"nodia","UP")
console.log(printFullName);  //func
printFullName()  //saujanya mahajan=>nodia,UP




let multiply = function(x,y){
    console.log(x*y)
}

let multiplyByTwo = function(y){
    let x=2
    console.log(x*y)
}


let multiplyByTwo1=multiply.bind(this,2)  //multiplyByTwo is same as multiplyByTwo1
multiplyByTwo1(3) //6