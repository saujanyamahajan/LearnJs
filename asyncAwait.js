//=============Async func================

////===============always return a promise
// async function getData() {
//   return "yo!";
// }
// // const data =getData();
// // console.log(data);

// const dataPromise = getData();
// dataPromise.then((res) => console.log(res));

////-----------------------promise already exsisting
// const p=new Promise ((resolve,reject)=>{resolve("youwhoo!!")})
// async function getData() {
//     return p;
//   }

//   const dataPromise = getData();
//   dataPromise.then((res) => console.log(res));

////========================await in async func
// const p = new Promise((resolve, reject) => {
//   resolve("youwhoo!!");
// });
// async function handlePromise() {
//   const val = await p;  //==============await is a keyword that is only used inside async func
//   console.log(p);
// }
// handlePromise();


//===========================
//WORKING OF ASYNC AWAIT
//========================
///////const p = new Promise((resolve, reject) => {
///////  setTimeout(() => {
///////    resolve("promise resoved");
///////  }, 3000);
///////});
///////const p2 = new Promise((resolve, reject) => {
///////    setTimeout(() => {
///////      resolve("promise resoved");
///////    }, 5000);
///////  });
///////  
///////  const p3 = new Promise((resolve, reject) => {
///////    setTimeout(() => {
///////      resolve("promise resoved");
///////    }, 10000);
///////  });
///////  
///////async function handlePromise() {
///////    console.log("2")
///////    const val3 = await p3;  //await is a keyword that is only used inside async func
///////    console.log(val3);
///////    console.log("5");
///////  const val = await p;  //await is a keyword that is only used inside async func
///////  console.log(val);
///////  console.log("1");
///////  const val2 = await p2;  //await is a keyword that is only used inside async func
///////  console.log(val2);
///////  console.log("3");
///////  
///////}
///////handlePromise();

//===================================
//// function getData() {
////  ======== //JS Engine will not wait for promise to be resolved
////   p.then((res) => console.log(res));
////   console.log("yo");
//// }
//
//// getData();


///REAL LIFE ASYNC AWAIT EXAMPLE

const gitHubAPI = "  https://api.github.com/users/saujanyamahajan";
async function handlePromise() {
    try{
    const data=await fetch(gitHubAPI)
    const jsonValue= await data.json()
    console.log(jsonValue)
    }
    catch(err){
        console.log(err)
    }
}
handlePromise();



//async is a keyword that is used with functions
//await can only be used inside a sync finctin to handle promises
//these promises are asynchronous



