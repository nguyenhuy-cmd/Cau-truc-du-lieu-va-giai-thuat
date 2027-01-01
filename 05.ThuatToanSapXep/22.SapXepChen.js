// Sắp xếp chèn: coi phần bên trái là đã sắp xếp, rồi lần lượt lấy từng phần tử ở phần chưa sắp xếp chèn vào
// Bài toán – Cho một mảng các số nguyên, hãy sắp xếp mảng đó
function sapXepChen(arr) {
    if (!Array.isArray(arr)) return -1;

    if (arr.length <= 1) return arr;

    for (let i = 1; i < arr.length; i++) {
        const key = arr[i];
        let j = i - 1;

        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j = j - 1;
        }
        arr[j + 1] = key;
    }
    return arr
}