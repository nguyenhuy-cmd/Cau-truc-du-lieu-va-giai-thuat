// Tìm kiếm thei chiều sâu trong cây nhị phân
/*
- Duyệt cây (Tree Traversal)
Thăm tất cả các nút (node) trong cây.
Một cấu trúc dữ liệu phân cấp như cây có thể được duyệt theo nhiều cách khác nhau:
Tìm kiếm theo chiều sâu (Depth First Search – DFS)
Tìm kiếm theo chiều rộng (Breadth First Search – BFS)
*/
/*
- Tìm kiếm theo chiều sâu (Depth First Search – DFS)
Thuật toán DFS bắt đầu tại nút gốc (root) và đi sâu hết mức có thể theo từng nhánh trước khi quay lui (backtracking).
Thăm nút gốc, thăm tất cả các nút ở cây con bên trái và thăm tất cả các nút ở cây con bên phải.
Tùy vào thứ tự thực hiện các bước này, có 3 kiểu duyệt DFS:
Preorder (Tiền thứ tự): Gốc → Trái → Phải
Inorder (Trung thứ tự): Trái → Gốc → Phải
Postorder (Hậu thứ tự): Trái → Phải → Gốc
Phụ đề dưới: "in order and post order, let's understand the steps" — "duyệt trung thứ tự và hậu thứ tự, cùng tìm hiểu các bước nhé."
*/
/*
- Duyệt tiền thứ tự (Preorder Traversal)
Đọc dữ liệu của nút (node hiện tại / gốc).
Thăm cây con bên trái.
Thăm cây con bên phải.   
*/