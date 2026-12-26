// Tìm kiếm nhị phân đệ quy
/*
Bài tập: Bài toán – Cho một mảng đã được sắp xếp gồm n phần tử và một phần tử mục tiêu t, 
hãy tìm chỉ số (index) của t trong mảng. Trả về -1 nếu không tìm thấy phần tử mục tiêu.
*/
function timKiem(arr, t, left = 0, right = arr.length - 1) {
    if (!Array.isArray(arr) || arr.length === 0) {
        return -1;
    }

    if (left > right) return -1;

    let mid = Math.floor((left + right) / 2);

    if (arr[mid] === t) return mid;

    if (t < arr[mid]) return timKiem(arr, t, left, mid - 1);

    if (t > arr[mid]) return timKiem(arr, t, mid + 1, right);
    return -1
}

/*
Độ phức tạp
Time complexity: O(log n)
Space complexity: O(log n) (do call stack đệ quy)
*/