// Sắp xếp nổi bọt: liên tục so sánh hai phần tử liền kề nhau và đổi chỗ chúng nếu chúng đứng sai thứ tự
function noiBot(arr) {
    if (!Array.isArray(arr) || arr.length === 0) return -1;

    let n = arr.length;
    let swapped;
    do {
        swapped = false;
        for (let i = 0; i <= n - 2; i++) {
            if (arr[i] > arr[i + 1]) {
                [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
                swapped = true;
            }

        }
        n--;
    } while (swapped)
    return arr;
}