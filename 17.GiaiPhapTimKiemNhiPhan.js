// Làm bài: 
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

console.log(timKiemNhiPhan([1, 3, 5, 7, 9], 3));
console.log(timKiemNhiPhan([1, 3, 5, 7, 9], 5));
console.log(timKiemNhiPhan([1, 3, 5, 7, 9], 7));
console.log(timKiemNhiPhan([1, 3, 5, 7, 9], 2));