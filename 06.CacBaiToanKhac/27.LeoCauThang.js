// Bài tooán leo cầu thang

// Giải bằng đệ quy:
function leoCauThang(n){
    if(n < 0) return 0;
    if( n === 0 || n === 1) return 1;

    const buocMotBuoc = leoCauThang(n - 1);
    const buocHaiBuoc = leoCauThang(n - 2);

    return buocHaiBuoc + buocMotBuoc;
}
console.log("n = -1 (âm):", leoCauThang(-1)); // 0
console.log("n = 0:", leoCauThang(0));       // 1
console.log("n = 1:", leoCauThang(1));       // 1
console.log("n = 2:", leoCauThang(2));       // 2
console.log("n = 3:", leoCauThang(3));       // 3
console.log("n = 4:", leoCauThang(4));       // 5
console.log("n = 5:", leoCauThang(5));       // 8
console.log("n = 6:", leoCauThang(6));

// Giải bằng cách khác(nhanh hơn)
function leocauThang2(n) {
    if (n < 0) return 0;
    if (n === 0 || n === 1) return 1;

    const a = [1, 1];
    for (let i = 2; i <= n; i++) {
        a[i] = a[i - 1] + a[i - 2];
    }
    return a[n];
}