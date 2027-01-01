// Tính giai thừa của 1 số
function giaiThua(n){
    if(n < 0 || !Number.isInteger(n)){
        return null
    }
    if(n === 1 || n === 0){
        return 1;
    }


    let ketQua = 1;
    for(let i = 2; i <= n; i++){
        ketQua *= i;
    }
    return ketQua;
}
console.log(giaiThua(5));
console.log(giaiThua(4));
console.log(giaiThua(3));

/*
Big-O Guide (Cẩm nang tra nhanh Big-O)

Calculation not dependent on input size – O(1) (Tính toán không phụ thuộc vào kích thước đầu vào – hằng số)

1 loop – O(n) (1 vòng lặp – tuyến tính)

2 nested loops – O(n^2) (2 vòng lặp lồng nhau – bậc hai)

Input size reduced by half – O(logn) (Kích thước đầu vào giảm một nửa sau mỗi bước – logarit)
*/