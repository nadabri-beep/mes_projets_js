// function numberofdigits(n){
//     let count = 0;
//      if(n === 0) {
//     count = 1;  
//   }
//     while(n > 0){
//         n = n / 10;
//         count++;
//  } 
//     return count;
// }

// function numberofdigits(n) {
//     if (typeof n !== 'number') {
//         console.log("Invalid input: Please enter a number.");
//         return;
//     }
//     let count = 0;
//     while (n > 0) {
//         n = Math.trunc(n / 10);
//         count++;
//     }
//     return count;
// }








function numberofdigits(n) {

    if (typeof n !== 'number') {
        console.log("the value you enter is not a number");
        return;

    }
    let count = 1;

    while (n > 9) {
        n = Math.floor(n / 10);
        count++;
    }
    return count;


}
console.log(numberofdigits(12355));

