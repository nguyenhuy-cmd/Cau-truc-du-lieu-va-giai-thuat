/*
Thuật toán sắp xếp nổi bọt (Bubble Sort) là thuật toán sắp xếp bằng cách lặp 
đi lặp lại việc so sánh từng cặp phần tử liền kề và đổi chỗ chúng nếu đứng sai 
thứ tự, cho đến khi toàn bộ mảng được sắp xếp.
*/
function sapXepNoiBot(a, n) {
    const limit = Math.min(n, a.length);// Tránh trượt quá độ dài nếu n > a.length
    for(let i = 0; i < n - 1; i++){
        for(let j = 0; j < n; j++){
            if(a[j] > a[j + 1]){
                // Đổi chỗ a[j] và a[j + 1]
                const temp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = temp
            }
        }
    }
    return a; 
}
const num = [5, 3, 8, 4, 2];
console.log(sapXepNoiBot(num, num.length));