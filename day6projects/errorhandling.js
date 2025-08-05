function divide (a, b) {
    if (b === 0) {
        throw new Error("Division by 0 is forbidden");
    }
    return a / b;
}
divide(1, 0); 