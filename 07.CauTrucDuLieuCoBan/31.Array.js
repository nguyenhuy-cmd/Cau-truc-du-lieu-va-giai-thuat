// Array
/*
Mảng (array) là một cấu trúc dữ liệu có thể chứa một tập hợp các giá trị.

Mảng có thể chứa kết hợp nhiều kiểu dữ liệu khác nhau. Bạn có thể lưu trữ chuỗi (strings), kiểu luận lý (booleans), số (numbers) hoặc thậm chí cả đối tượng (objects) trong cùng một mảng.

Mảng có thể thay đổi kích thước (resizable). Bạn không cần phải khai báo kích thước của mảng trước khi tạo nó.

Mảng trong JavaScript được đánh chỉ số bắt đầu từ 0 (zero-indexed) và thứ tự thêm vào của các phần tử luôn được giữ nguyên.

Mảng là đối tượng có thể duyệt qua được (iterables). Chúng có thể được sử dụng với vòng lặp for...of.
*/

const arr = [];
arr.push(4);// Thêm phần tử vào mảng
for(const item of arr){
    console.log(item);
    
}// Duyệt qua tất cả phần tử trong mảng

arr.unshift(0);// dùng để thêm giá trị vào đầu mảng

arr.pop();// Xóa phần tử ở cuối mảng

arr.shift();// Xóa phần tử ở đầu mảng

arr.map()// dùng để biến đổi từng phần tử của mảng thành một giá trị mới và trả về một mảng mới có cùng độ dài, mà không làm thay đổi mảng arr gốc
// Vd:
const nums = [1, 2, 3];
const doubled = nums.map((x) => x * 2);
console.log(doubled); // [2, 4, 6]
console.log(nums);    // [1, 2, 3] (mảng gốc giữ nguyên)

arr.filter()// dùng để lọc các phần tử thỏa mãn điều kiện và trả về một mảng mới, mà không làm thay đổi mảng arr gốc.
// Vd:
const nums2 = [1, 2, 3, 4, 5, 6];
const evenNums = nums2.filter((x) => x % 2 === 0);
console.log(evenNums); // [2, 4, 6]
console.log(nums2);     // [1, 2, 3, 4, 5, 6] (mảng gốc giữ nguyên)

arr.reduce()//dùng để gom (tích lũy) toàn bộ phần tử của mảng thành một giá trị duy nhất — có thể là số, chuỗi, object, Map, hoặc thậm chí một mảng mới — mà không làm thay đổi mảng arr gốc.
// Vd: 
const nums3 = [1, 2, 3, 4];
const sum = nums.reduce((acc, cur) => acc + cur, 0);
console.log(sum);  // 10
console.log(nums3); // [1, 2, 3, 4]

arr.concat()//dùng để nối hai hoặc nhiều mảng (hoặc giá trị rời) thành một mảng mới, mà không làm thay đổi mảng arr gốc.
// Vd:
const a = [1, 2];
const b = [3, 4];
const merged = a.concat(b, 5);
console.log(merged); // [1, 2, 3, 4, 5]
console.log(a);      // [1, 2] (mảng gốc giữ nguyên)
console.log(b);      // [3, 4]

arr.slice(start, end)// dùng để cắt (sao chép) một đoạn mảng từ start đến trước end và trả về mảng mới, không làm thay đổi mảng arr gốc.
// Vd:
const arr2 = [10, 20, 30, 40, 50];
console.log(arr2.slice(1, 3)); // [20, 30] (lấy index 1, 2 — không lấy index 3)
console.log(arr2.slice(2));    // [30, 40, 50] (từ index 2 đến hết)
console.log(arr2.slice(-2));   // [40, 50] (2 phần tử cuối)
console.log(arr2.slice());     // [10, 20, 30, 40, 50] (copy nông toàn mảng)
console.log(arr2);             // [10, 20, 30, 40, 50] (mảng gốc giữ nguyên)

arr3.splice(start, deleteCount, ...items)// dùng để thêm, xóa hoặc thay thế phần tử trực tiếp trên mảng arr (làm thay đổi mảng gốc) và trả về mảng chứa các phần tử đã bị xóa.
// Vd:
const arr3 = ["a", "b", "c", "d"];
// Xóa 1 phần tử tại index 1
const removed = arr3.splice(1, 1);
console.log(removed); // ["b"]
console.log(arr3);     // ["a", "c", "d"]
// Chèn thêm phần tử tại index 1 mà không xóa phần tử nào
arr3.splice(1, 0, "x", "y");
console.log(arr3); // ["a", "x", "y", "c", "d"]
// Thay thế 2 phần tử từ index 2 bằng "z"
const replaced = arr3.splice(2, 2, "z");
console.log(replaced); // ["y", "c"]
console.log(arr3);      // ["a", "x", "z", "d"]

// =========================================================
/*
- Mảng - Độ phức tạp thời gian Big-O (Array - Big-O time complexity)

Chèn / xóa ở cuối – O(1)

Chèn / xóa ở đầu – O(n)

Truy cập (Access) – O(1)

Tìm kiếm (Search) – O(n)

Push / pop – O(1)

Shift / unshift / concat / slice / splice – O(n)

forEach / map / filter / reduce – O(n)
*/