/*
Thuật toán tìm kiếm nhị phân (Binary Search) là thuật toán tìm vị trí của một 
giá trị mục tiêu trong một danh sách/mảng đã được sắp xếp bằng cách liên tục 
chia đôi phạm vi tìm kiếm ở mỗi bước.
*/
function sapXepChen(a, n) {
    const limit = Math.min(n, a.length);// Tránh trượt quá độ dài nếu n > a.length
    for(let i = 1; i < n; i++ ){
       let j = i;
        while(j > 0 && a[j] <= a[j -1]){
            let temp = a[j];
            a[j] = a[j - 1];
            a[j - 1] = temp;
            j--;
        }
    }
    return a;
}
const num = [1,10, 8, 7, 5, 2, 4, 3];
console.log(sapXepChen(num, num.length));