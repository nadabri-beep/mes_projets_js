const fs=require('fs')


function ReadFileAsync(pathFile){
    return new Promise((resolve,reject)=>{
        fs.readFile(pathFile,'utf-8',(err,data)=>{
            if(err){
                reject(`Error lors de la lecture du fichier : ${err.message}`)
            }else{
                resolve(data)
            }

        })
    })
}

ReadFileAsync('../Files/.file')

module.exports={ReadFileAsync} // exporter une fonction

    //------------------------------
    const fs=require('fs')

async  function WriteFile(path,text){
    try{
        fs.appendFile(path,text,(err)=>{
            if(err){
                console.log(`'l'op;eration de ajouter une ligne dans le fichoer ne pas fonctione ? ${err.message}`);
            }
            else{
                console.log("ligne ajoutée avec succés !")
            }
        })
    }catch(err){
        console.log("++++++"+err)
    }
}

module.exports={WriteFile}
//-------------------------
const fs=require('fs')

async  function processFiles(pathsList,text){
    try{
        pathsList.forEach(element => {    
            fs.appendFile(element,text,(err)=>{
                if(err){
                    console.log(`l'op;eration de ajouter une ligne dans le fichoer ne pas fonctione ? ${err.message}`);
                }
                else{
                    console.log("ligne ajoutée avec succés !")
                }
            })
        });
    }catch(err){
        console.log("++++++"+err)
    }
}

module.exports={processFiles}




