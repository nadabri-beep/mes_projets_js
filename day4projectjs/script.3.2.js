const countEven = [1, 2, 4, 3, 8];
let count = 0;
for (let i = 0; i < countEven.length; i++) {
    if (countEven[i] % 2 === 0) {
        count++;
    }
}
console.log("il y a " + count + " nombres paires");
function countEvenNumbers() {
    return count;
}

export { countEvenNumbers };