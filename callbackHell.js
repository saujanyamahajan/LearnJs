console.log("sol")

setTimeout( function(){  //set time is a asnychronous func
    console.log("timer");
},5000)

console.log("sol1")


const cart=["shoes","pants","kurti"];
//order is creted only then the paymnt can be done
//so first the order is cretaed and then the proceed to payment
//  is callbacked 
//after the proceed to payment we need to call show order summary
//so we will callback this func after successful execution of
//proceed payment

api.createOrder(cart,function(){
    api.proceedToPayment(function(){
        api.showOrderSummary(function(){
            api.updateWallt()
        })
    });
})

//issue 1
// one api inside other forms a callback hell
//unreadable and unmaintable
//this structure is called pyramid of doom

//issue 2
//inversion of control
//losing the control of your code using callbacks 
    //like we will lose control over proceedToPayment as 
    //it is callbacked through CreateOrder 
    //giving the control of our program to another func 
    



