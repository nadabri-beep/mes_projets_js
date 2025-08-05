/*function walkDog(){
    let dog=true;
    return new Promise((resolve,reject)=>{
        dog?resolve("dog can walk"):reject("dog cannot walk");
    })*/
   const walkDog=new Promise((resolve,reject)=>{
    let dog= false;
    if(dog){resolve('good dog')}
    else{reject('bad dog')}
   }).then((present)=>console.log(present))
   .catch((absent)=>console.log(absent))