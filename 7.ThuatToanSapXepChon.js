/*
Thuật toán sắp xếp chọn (Selection Sort) là thuật toán sắp xếp bằng cách tìm 
phần tử nhỏ nhất (hoặc lớn nhất) trong phần mảng chưa được sắp xếp, rồi đổi 
chỗ nó với phần tử đầu tiên của phần chưa sắp xếp đó.
*/
function sapXepChon(a, n) {
    const limit = Math.min(n, a.length);// Tránh trượt quá độ dài nếu n > a.length

    for (let i = 0; i < n - 1; i++) {
        let i_min = i;
        let v_min = a[i];
        for (let j = i; j < n; j++) {
            if (a[j] < v_min) {
                v_min = a[j];
                i_min = j;
            }
        }
        let temp = a[i];
        a[i] = a[i_min];
        a[i_min] = temp;
    }
    return a;
}
const num = [1, 10, 8, 7, 5, 2, 4, 3];
console.log(sapXepChon(num, num.length));