function Fibonacci(n) {
    const fin = [0, 1];
    for (let i = 2; i <= n; i++) {
        fin[i] = fin[i - 1] + fin[i - 2];
    }
    return fin;
}


console.log(Fibonacci(2));
console.log(Fibonacci(3));
