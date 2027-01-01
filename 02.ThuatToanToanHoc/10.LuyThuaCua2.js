// Cho số nguyên n hãy xem nó có phải là lũy thừa của 2 không
function luyThua(n){
    if(n < 1 || !Number.isInteger(n)){
        return false;
    }

    while(n > 1 && n % 2 === 0){
        n = n / 2;
    }

    return n === 1
}
//Độ phức tạp O(logn)