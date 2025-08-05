function calculator(N1, OP, N2) {
    let result;
    switch (OP) {
        case '+':
            result = N1 + N2;
            break;
        case '-':
            result = N1 - N2;
            break;
        case '*':
            result = N1 * N2;
            break;
        case '/':
            if (N2!== 0) {
            result = N1 / N2;
            }else{
                console.log("Invalid input: Division by zero is not allowed.");
            }
             break;
        default:
            result = "Invalid operator: Please use +, -, *, or /.";

    }
   
    console.log(N1 + OP + N2 + " = " + result);
}
calculator(10, '/', 2);