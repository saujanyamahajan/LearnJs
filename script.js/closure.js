/// closure
/// closure is a function that has access to the variables of 
// its parent scope even after the parent function has closed.

function counter(){
    var count =0;
     return function incCounter(){
         count++;
         console.log(count);
     }
  }
  var counter1=counter();
  //console.log(counter1)
  counter1();
  counter1();
  
  
  var counter2=counter();
  counter2();
  counter2();
  counter2();
  
  
  function counterConstructor(){
      var count1=0;
      this.increamentCounter= function() {
          count1++;
          console.log(count1);
      }
          this.decrementCounter= function() {
          count1--;
          console.log(count1);
      }
  }
  var counter3= new counterConstructor();
  counter3.increamentCounter();
  counter3.increamentCounter();
  counter3.decrementCounter();
  
  
  
  function ab(){
      var x=0;   /// this x cannot be garbage collected
      // as y is calling a and x is enclosed to b
      var z=0;
      return function b(){
          console.log(x);
      }
  }
  var y=ab();
  //.......
  ///at this pt z can be smartly garbage collected as there is no use of var z in func y
 // y();
  
  
  /// so closers consume a lot a memory
  // co modern browsers like v8 have smart garbage collection mechanism it smarty collects 
  //garbage
  
  
  
  
  
  ////FIRST CLASS FUNCTION
  
  
//function statements are also known as function declarations
function a(){
    console.log("a");
}
//function expression
var b = function b(){
    console.log("b");
}
 console.log(a);
 console.log(b);

//anonymous function
//function(){
//    console.log("anonymous function");  //Uncaught SyntaxError: Function statements require a function name
//}
var d = function (){
    console.log("b");
}
console.log(d);
//named function expression
var calling= function c(){
    console.log("b");
}
//c();//Uncaught ReferenceError: c is not defined

//insted
var calling= function c(){
    console.log(c);
}
console.log(calling());


 //first class functions
//first class functions are those functions that can be passed as 
// an argument to other functions, returned from other functions, and assigned to a variable.
//first class functions are also known as first class citizens.
var e= function(param1,param2){
    return function f(){
        console.log("f");
    }
}
console.log(e);
console.log(e());
console.log(e(1,2));
console.log(e(1,2)());

//diff bw passing as an argument and returning as an argument
function a(){
    console.log("a");
}
function b(){
    console.log("b");
}
console.log(a);
console.log(b);