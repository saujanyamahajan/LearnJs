//const cart=["shoes","pants","kurti"];
//
//
//acreateOrder(cart,function(Orderid){
//    proceedToPayment(Orderid)
//        })
//
//PROMISE FUNC
//const promise = creatrOrder(cart)
//
//promise.then(function(Orderid){
//    proceedToPayment(orderId);
//})

//if we use promise the callback func proceedToPayment becomes
// independent of create order
// cortrol is taken back fromit
//if we get and obj promise back from creteOrder then only
//proceedToPayment is called

//++++++++++++++++++++++++++++++++++

//promise is an object representing the eventual completion
//or failure of an synchronous operation

//promises comes with a lot of truth as thay are
//IMMUTABLE
//===============================
const gitHubAPI = "  https://api.github.com/users/saujanyamahajan";
const user = fetch(gitHubAPI);
console.log(user);

//callback hell can be avoided by promise chaining
//==========================================
//api.createOrder(cart,function(){
//    api.proceedToPayment(function(){
//        api.showOrderSummary(function(){
//            api.updateWallt()
//        })
//    });
//})
//===================================
//promise chaning
//while doing promise chaining what ever data we get from creatrOrder
//needs to be passed on to proceedToPayment
//and so on
// so we need to use return
//=============================================
//creatrOrder(cart)
//.then(function(Orderid){
//   return proceedToPayment(orderId);
//})
//.then(function(paymentInfo){
//    return showOrderSummary(paymentInfo)
//})
//.then(function(paymentInfo){
//    return updateWallt(paymentInfo)
//})
//
//creatrOrder(cart)
//.then(Orderid => proceedToPayment(orderId))
//.then(paymentInfo=> showOrderSummary(paymentInfo))
//.then(paymentInfo => updateWallt(paymentInfo))

//Creating a promise
//
//const cart=["shoes","pants","kurti"];
//
//creatrOrder(cart)
//.then(function(Orderid){
//    console.log(Orderid)
//   //return proceedToPayment(orderId);
//})
//.catch(function(err){
//    console.log(err);
//})
////PRODUCER
//function creatrOrder(cart){
//    const pr=new Promise(function(resolve,reject){
//        //crete order
//        //validate cart
//        //orderid
//        if(!validateCart(cart)){
//            const err=new Error("Cart is not valid");
//            reject(err);
//        }
//        //logic for create order
//        const orderid="12345"
//
//        if(orderid){
//            setTimeout(() => {
//                resolve(orderid)
//            }, 5000);
//            //resolve(orderid)
//        }
//    })
//    return pr;
//}
//function validateCart(cart){
//    //return true;
//    return false;
//}
//

//promise chaining

const cart = ["shoes", "pants", "kurti"];

// creatrOrder(cart)
// .then(function(orderId){
//     console.log(orderId)
//     return orderId
// }).catch(function(err){
//     console.log(err);
// })
// .then(function(orderId){
//     console.log("what ever happens I will be called")
// })
// .then(function(orderId){
//     return proceedToPayment(orderId);
// }).then(function (paymentInfo) {
//     console.log(paymentInfo)
// })

// //PRODUCER
// function creatrOrder(cart){
//     const pr=new Promise(function(resolve,reject){
//         //crete order
//         //validate cart
//         //orderid
//         if(!validateCart(cart)){
//             const err=new Error("Cart is not valid");
//             reject(err);
//         }
//         //logic for create order
//         const orderId="12345"

//         if(orderId){
//             setTimeout(() => {
//                 resolve(orderId)
//             }, 5000);
//             //resolve(orderid)
//         }
//     })
//     return pr;
// }
// function proceedToPayment(orderId){
//     //
//     return new Promise(function(resolve,reject){
//         resolve("payment successful")
//     })
// }
// function validateCart(cart){
//     //return true;
//     return false;
// }

createOrder(cart)
  .then(function (orderId) {
    console.log(orderId);
    return proceedToPayment(orderId);
  })
  .then(function (paymentInfo) {
    console.log(paymentInfo);
    return showOrderSummary(paymentInfo);
  })
  .then(function (summary) {
    console.log(summary);
    return updateWallet(summary);
  })
  .then(function (history) {
    console.log(history);
  })
  .catch(function (err) {
    console.log(err.message);
  });

function createOrder(cart) {
  const pr = new Promise(function (resolve, reject) {
    //create order
    //validate cart
    //orderid
    if (!validateCart(cart)) {
      const err = new Error("Cart is not valid");
      reject(err);
    }
    //logic for create order
    const orderId = "12345";

    if (orderId) {
      setTimeout(() => {
        resolve(orderId);
      }, 5000);
      //resolve(orderid)
    }
  });
  return pr;
}
function proceedToPayment(orderId) {
  ///
  return new Promise(function (resolve, reject) {
    resolve("payment successful");
  });
}
function showOrderSummary(summary) {
  ///
  return new Promise(function (resolve, reject) {
    resolve("order successful");
  });
}
function updateWallet(history) {
  ///
  return new Promise(function (resolve, reject) {
    resolve("see history");
  });
}

function validateCart(cart) {
  return true;
  //return false;
}
