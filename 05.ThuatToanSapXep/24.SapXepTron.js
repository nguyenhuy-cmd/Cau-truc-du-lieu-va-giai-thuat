/*
- Sắp xếp trộn: một thuật toán sắp xếp theo tư duy Chia để trị (Divide and Conquer):

+ Chia (Divide): Cắt mảng thành 2 nửa (khoảng mid = Math.floor(arr.length / 2)), rồi đệ quy 
chia tiếp cho tới khi mỗi mảng con chỉ còn 0 hoặc 1 phần tử (mặc định đã có thứ tự).

+ Trị & Trộn (Conquer & Merge): Trộn (gộp) từng cặp mảng con đã sắp xếp thành một mảng lớn 
hơn vẫn giữ đúng thứ tự bằng kỹ thuật 2 con trỏ.
*/
//  Bài toán – Cho một mảng các số nguyên, hãy sắp xếp mảng đó
function sapXepTron(arr) {
    if (!Array.isArray(arr)) return false;

    let n = arr.length;

    if (n <= 1) return arr;

    const mid = Math.floor(n / 2);
    let left = sapXepTron(arr.slice(0, mid));
    let right = sapXepTron(arr.slice(mid));

    return sapxep(left, right);
}

function sapxep(left, right) {
    const result = [];
    let j = 0;
    let i = 0;

    // So sánh từng cặp cho đến khi 1 bên hết phần tử
    while(i < left.length && j < right.length){
        if(left[i] <= right[j]){
            result.push(left[i]);
            i++;
        }else{
           result.push(right[j]);
           j++;     
        }

    }

    // lấy 1 phần còn lại của left(nếu có)
    while(i < left.length){
        result.push(left[i]);
        i++;
    }

    // 3. Lấy nốt phần còn lại của right (nếu có)
    while (j < right.length) {
        result.push(right[j]);
        j++;
    }

    return result;

}

console.log(sapXepTron([38, 27, 43, 3, 9, 82, 10]));