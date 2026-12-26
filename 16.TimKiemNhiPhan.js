// Tìm kiếm nhị phân: chỉ áp dụng với mảng đã sắp xếp
/*
Bài toán – Cho một mảng đã được sắp xếp gồm n phần tử và một phần tử mục tiêu t, hãy tìm chỉ 
số (index) của t trong mảng. Trả về -1 nếu không tìm thấy phần tử mục tiêu.)
*/
function timKiemNhiPhan(arr, n) {
    if (!Array.isArray(arr)) return -1;

    let left = 0;
    let right = arr.length - 1;
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] === n) {
            return mid;
        }
        if (n < arr[mid]) {
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }
    return -1;
}