const fs = require('fs');
function fileReading(path){
    return new Promise((resolve,reject)=>{
        fs.readFile(path,'utf-8',(error,data)=>{
            if(error){
                reject(`${error.message}`)
            }else{resolve(data)}
        }
     )}
    )}
fileReading('./NONSENCE.txt')
.then((data)=>{
    console.log( data);
}).catch((error)=>{
    console.error("Erreur :"+ error); 
})          
    





