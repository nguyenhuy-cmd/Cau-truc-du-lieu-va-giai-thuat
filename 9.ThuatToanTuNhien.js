/*
Thuật toán tự nhiên(là các thuật toán được mô tả  ngắn gọn, dễ hiểu nhưng phần lớn chưa hiệu quá)
là thuật toán có sử dụng yếu tố ngẫu nhiên trong quá trình 
thực hiện để đưa ra quyết định hoặc chọn bước đi tiếp theo, thay vì đi theo 
một đường cố định.
*/
// Tính lũy thừa:
function tinhLuyThua(a, n) {
    let p = 1;
    for (let i = 0; i < n; i++) {
        p = p * a;
    }
    return p;
}
const num = 4;
console.log(tinhLuyThua(num, 4));

// Bài toán: Tìm Cặp điểm trong trục tòa độ gần nhất 
function tinhCapDiem(x, y, n) {

    let minDist = Infinity;
    let bestPair = [-1, -1];

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (i !== j) {
                let d = Math.hypot(x[i] - x[j], y[i] - y[j]);
                if (d < minDist) {
                    minDist = d;
                    bestPair = [i, j];
                }
            }
        }
    }
    return {
        pointA: { x: x[bestPair[0]], y: y[bestPair[0]] },
        pointB: { x: x[bestPair[1]], y: y[bestPair[1]] },
    }
}
const x = [0, 3, 10];
const y = [0, 4, 10];
console.log(tinhCapDiem(x, y, x.length));