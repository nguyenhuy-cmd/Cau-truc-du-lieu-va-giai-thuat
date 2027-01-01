// Tìm kiếm tuyến tính: 
/*
Bài toán – Cho một mảng gồm n phần tử và một phần tử mục tiêu t, hãy tìm chỉ số (index) của t
trong mảng. Trả về -1 nếu không tìm thấy phần tử mục tiêu.)
*/

function timKiem(arr, t) {
    if (!Array.isArray(arr)) return -1;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === t) {
            return i;
        }
    }
    return -1;
}