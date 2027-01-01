// Dãy đệ quy fibonacci đệ quy
/*
Recursive Fibonacci sequence (Dãy Fibonacci đệ quy)

Problem – Give a number n, find the nth element of the Fibonacci sequence: (Bài toán – 
Cho một số n, tìm phần tử thứ n của dãy Fibonacci)

In mathematics, the Fibonacci sequence is a sequence in which each number is the sum of the 
two preceding ones: (Trong toán học, dãy Fibonacci là dãy số trong đó mỗi số bằng tổng của 
hai số đứng ngay trước nó)
*/
function Fibonacci(n){
    if(n < 0 || !Number.isInteger(n)) return null;
    if(n < 2) return n;

    return Fibonacci(n - 1) + Fibonacci(n - 2);
}

console.log(Fibonacci(3));
console.log(Fibonacci(5));
console.log(Fibonacci(14));
console.log(Fibonacci(-8));
