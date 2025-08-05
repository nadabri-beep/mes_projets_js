function drawTriangle(n) {
    let j = 1;
    for (let i = 1; i <= n; i += 2) {

        console.log("  ".repeat(n - j) + (" x").repeat(i))
        j++;
    }
}
drawTriangle(7)