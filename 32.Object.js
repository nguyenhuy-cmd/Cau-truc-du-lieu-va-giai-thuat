// Object
/*
- Đối tượng là một tập hợp không có thứ tự gồm các cặp khóa - giá trị (key-value). Khóa (key) phải có kiểu dữ liệu là 
chuỗi (string) hoặc ký hiệu (symbol), trong khi giá trị (value) có thể thuộc bất kỳ kiểu dữ liệu nào.

- Để lấy một giá trị, bạn có thể dùng khóa tương ứng. Việc này có thể thực hiện bằng cách sử dụng ký hiệu dấu chấm 
(dot notation, ví dụ obj.key) hoặc ký hiệu dấu ngoặc vuông (bracket notation, ví dụ obj["key"]).

- Đối tượng không phải là đối tượng có thể duyệt qua được (iterable). Bạn không thể sử dụng nó trực tiếp với vòng 
lặp for...of.
*/

const obj = {
    name: "Huy",
    age: 23,
    myName: function(){
        console.log(this.name);
        
    }
};
obj.soThich= "Chơi";// Thêm cặp khóa và giá trị
delete obj.soThich;// Xóa 1 cặp khoóa và giá trị
console.log(obj);
console.log(obj[age]);
obj.myName();

//=====================================
Object.keys(obj)// là phương thức dùng để lấy toàn bộ tên thuộc tính (key) của đối tượng obj và trả về dưới dạng một mảng chuỗi (string[]).
const keys = Object.keys(obj);
console.log(keys); // ["name", "age", "soThich"]

Object.values(obj)// dùng để lấy toàn bộ giá trị (value) của các thuộc tính trong obj và trả về dưới dạng một mảng.
const values = Object.values(obj);
console.log(values); // ["Huy", 23, "Chơi"]

Object.entries(obj)// dùng để lấy toàn bộ cặp [key, value] của đối tượng obj và trả về dưới dạng một mảng các mảng con ([[key1, value1], [key2, value2], ...]).
const entries = Object.entries(obj);
console.log(entries);
// [["name", "Huy"], ["age", 23], ["soThich", "Chơi"]]

// Phức tạp về thời gian
/*
- Đối tượng - Độ phức tạp thời gian Big-O (Object - Big-O time complexity)
Thêm (Insert) – $O(1)
Xóa (Remove) – $O(1)
Truy cập (Access) – $O(1)
Tìm kiếm (Search) – $O(n)
Object.keys() – $O(n)
Object.values() – $O(n)
Object.entries() – $O(n)$
*/