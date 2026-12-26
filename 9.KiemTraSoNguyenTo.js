// Cho 1 số nguyên tố, hãy kiểm tra xem đấy có phải là số nguyên tố hay không 
function soNguyenTo(n){
    if(!Number.isInteger(n)|| n < 2){
        return false;
    }

    for(let i = 2; i< n; i++){
        if(n % i === 0){
            return false;
        }
    }
    return true;
}