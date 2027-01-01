// Map: Map là một cấu trúc dữ liệu có sẵn trong JavaScript (ES6+), dùng để lưu trữ các cặp khóa – giá trị (key -> value) và giữ nguyên thứ tự thêm vào.   
/*
- Các đặc điểm chính của Map
Key linh hoạt: Khác với Object (chỉ dùng string hoặc Symbol làm key), Map chấp nhận mọi kiểu dữ liệu làm key: number, string, boolean, object, array, function...   
Có thể duyệt trực tiếp: Map là iterable, nên dùng được for...of, .forEach(), destructuring [key, value].
Thao tác nhanh & rõ ràng: Dùng .set(k, v), .get(k), .has(k), .delete(k), .clear(), .size (không lo đụng thuộc tính kế thừa của Object.prototype). 
*/

/*
- So sánh Object và Map (Object vs Map)

Object không có thứ tự, trong khi Map có thứ tự.

Khóa (key) trong Object chỉ có thể là kiểu string hoặc symbol, trong khi trong Map có thể là bất kỳ kiểu nào.

Object có prototype và có thể chứa một số khóa mặc định, dễ xung đột với khóa của bạn nếu không cẩn thận. Ngược lại, Map không chứa khóa mặc định nào.

Object không phải là kiểu có thể duyệt qua được (not iterable), trong khi Map là iterable.

Số lượng phần tử trong Object phải tự tính thủ công (ví dụ qua Object.keys(obj).length), trong khi Map có sẵn thuộc tính size.

Ngoài việc lưu dữ liệu, bạn có thể gắn thêm hành vi/chức năng (như phương thức/hàm) cho Object, trong khi Map chỉ giới hạn ở việc lưu dữ liệu.
*/

//Vd
const map = new Map();

map.set("name", "Huy");
map.set(1, "số một");

console.log(map.get("name")); // "Huy"
console.log(map.has(1));      // true
console.log(map.size);        // 2

for (const [key, value] of map) {
  console.log(key, "->", value);
}