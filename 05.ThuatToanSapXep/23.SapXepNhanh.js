// Sắp xếp nhanh: chọn một phần tử làm chốt (pivot), chia mảng thành hai nhóm (nhỏ hơn pivot và lớn hơn pivot), rồi gọi đệ quy sắp xếp từng nhóm.
/*
Identify the pivot element in the array (Xác định phần tử chốt / pivot trong mảng)

Pick first element as pivot: Chọn phần tử đầu tiên làm chốt

Pick last element as pivot (Our approach): Chọn phần tử cuối cùng làm chốt (Cách làm của khóa)

Pick a random element as pivot: Chọn một phần tử ngẫu nhiên làm chốt

Pick median as pivot: Chọn phần tử trung vị làm chốt
*/
//  Bài toán – Cho một mảng các số nguyên, hãy sắp xếp mảng đó
function sapXepNhanh(arr, low = 0, hight = arr.length - 1) {

    if (!Array.isArray(arr)) return false;

    if (arr.length <= 1 || low >= hight) {
        return arr;
    }

    let pivot = partition(arr, low, hight);
    sapXepNhanh(arr, low, pivot - 1);
    sapXepNhanh(arr, pivot + 1, hight);

    return arr;
}

function partition(arr, low, hight) {

    // Chọn ngẫu nhiên 1 phần tử làm chốt
    let randomIndex = ngau_nhien(low, hight);
    [arr[randomIndex], arr[hight]] = [arr[hight], arr[randomIndex]];

    // Phân hoạch Lomuto
    let pivot = arr[hight];
    let i = low - 1;

    for (let j = low; j < hight; j++) {
        if (arr[j] <= pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
    }
    // 3. Đặt chốt vào đúng vị trí ranh giới và trả về chỉ số của nó
    [arr[i + 1], arr[hight]] = [arr[hight], arr[i + 1]];
    return i + 1;
}