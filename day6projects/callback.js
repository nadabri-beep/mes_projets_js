 function youdidit(){
console.log("you did it!");
 }
 function comment(NAME,callback){
    console.log(NAME+"your score is A+ ");
     callback();
 }
 comment("IMAD ",youdidit);

