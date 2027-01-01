// Set:
/*
Set (tập hợp) là một cấu trúc dữ liệu có thể chứa một tập hợp các giá trị. 
Tuy nhiên, các giá trị này phải là duy nhất (không trùng lặp).
Set có thể chứa kết hợp nhiều kiểu dữ liệu khác nhau. 
Bạn có thể lưu trữ chuỗi (strings), kiểu luận lý (booleans), số (numbers) hoặc thậm chí cả đối tượng (objects) trong cùng một set.
Set có kích thước linh hoạt (dynamically sized). 
Bạn không cần phải khai báo kích thước của set trước khi tạo nó.
Set không duy trì thứ tự thêm vào (insertion order).
Set là đối tượng có thể duyệt qua được (iterables). 
Chúng có thể được sử dụng với vòng lặp for...of.   
*/
const set = new Set([1, 2, 2, 3, 1]);
for(const item of set){
    console.log(item);
    
}
set.add(4);          // Set(4) { 1, 2, 3, 4 }(thêm)
set.add(2);          // Vẫn là { 1, 2, 3, 4 } (không thêm bản trùng)
console.log(set.has(3)); // kiểm tra xem phần tử có tồn tại trong obj hay không
set.delete(1);       // Xóa 1
console.log(set.size);   // 3
set.clear();// Xoác tất cả các giá trị trong obj

//===============================================
/*
- Set vs Array

Mảng (Arrays) có thể chứa các giá trị trùng lặp trong khi Tập hợp (Sets) thì không.

Thứ tự thêm vào (insertion order) được duy trì trong mảng, nhưng không phải vậy đối với Set.

Việc tìm kiếm và xóa một phần tử trong Set nhanh hơn so với trong mảng.
*/
