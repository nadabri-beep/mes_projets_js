/*async function fetchUserData(){
    try{
        const response = await fetch('https://dummyjson.com/users');
    if(!response.ok){
        throw new error(`HTTP error! Status:${response.status}`);
    }
    const data = await response.json();
    console.log(data);
}catch (error){
    console.error('Error fetching user data:', error);
}
}

function walkDog(){
    let dog=true;
    return new Promise((resolve,reject)=>{
        dog?resolve("dog can walk"):reject("dog cannot walk");
    })
}

function cleanKitchen(){
    let kitchen=true;
    return new Promise((resolve,reject)=>{
        kitchen?resolve("kitchen is cleaned"):reject("kitchen is not claeaned");
    })
}


function dohomework(){
    let homework=true;
    return new Promise((resolve,reject)=>{
        homework?resolve("homework is done"):reject("homework isn't done");
    })
}

walkDog().then(resolved=>{
    console.log(resolved)
    return cleanKitchen();
})*/

console.log("something 1")

const myPromise =new Promise((resolve,reject)=>{
    let boo=false;
    if(boo ){resolve('ok')}
    else{reject('not found')}
})

myPromise.then((on)=>console.log(on))
.catch((off)=>console.log(off))

console.log("something 2")
