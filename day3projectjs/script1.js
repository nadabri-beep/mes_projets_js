function fact(x) {
    if (x >= 0) {
        let f = 1;
        for (let i = 1; i <= x; i++) {
            
            f = f * i;
        }
        return f
    } else {
        console.log("Invalid input: Factorial is not defined for negative numbers.");
    }

}




// console.log(fact(5));



function combinatorial(n, k) {
    if (n % 1 == 0 && k % 1 == 0) {
        if (0 <= k && k <= n) {

            console.log("la combinaison C(n,k)est:" + fact(n) / (fact(k) * fact(n - k)))
        }
        else {
            console.log("Invalid input: Please enter non-negative integers for n and k.");
        }
    }
}
combinatorial(3, 2);

