// Cây tìm kiếm nhị phân
/*
Là một cấu trúc dữ liệu dạng cây trong đó mỗi nút (node) có tối đa hai nút con.
Hai nút con đó được gọi là con trái (left child) và con phải (right child).
*/
/*
Nút bên trái (left): chứa giá trị nhỏ hơn node cha (left.value < parent.value).
Nút bên phải (right): chứa giá trị lớn hơn (hoặc bằng, tùy quy ước cài đặt) node cha (right.value > parent.value).
*/
/*
- Các thao tác trên cây nhị phân tìm kiếm (Binary Search Tree Operations)
Insertion (Chèn): Thêm một nút vào cây.
Search (Tìm kiếm): Tìm một nút dựa vào giá trị của nó.
DFS & BFS (Duyệt theo chiều sâu & duyệt theo chiều rộng): Thăm tất cả các nút trong cây.
Deletion (Xóa): Xóa một nút dựa vào giá trị của nó.
*/
/*
- Ứng dụng của cây nhị phân tìm kiếm (Binary Search Tree Usage):
Tìm kiếm (Searching): Tra cứu giá trị nhanh theo thứ tự phân nhánh (O(log n) trung bình
nếu cây cân bằng).
 
Sắp xếp (Sorting): Duyệt trung thứ tự (In-order: trái → gốc → phải) để lấy ra dãy tăng
dần.
 
Cài đặt các kiểu dữ liệu trừu tượng (ADT): Ví dụ như bảng tra cứu (lookup tables) 
và hàng đợi ưu tiên (priority queues — thực tế thường dùng biến thể cây cân bằng hoặc
    Heap).  
*/