// Tính giai thừa bằng đệ quy
function giaiThua(n){
    if( n < 0 || !Number.isInteger(n)) return null;
    if( n  === 0 || n === 1 ) return 1;
    return n * giaiThua(n -1);
}
// Big(O) = O(n)