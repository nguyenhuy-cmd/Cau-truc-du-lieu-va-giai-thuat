/*
Objects – Big-O (Độ phức tạp Big-O của Object)

Một object là một tập hợp các cặp khóa – giá trị (key-value pairs).

Insert (Thêm phần tử) – O(1)

Remove (Xóa phần tử) – O(1)

Access (Truy cập theo key) – O(1)

Search (Tìm kiếm theo value) – O(n)

Object.keys() (Lấy danh sách các key) – O(n)

Object.values() (Lấy danh sách các value) – O(n)

Object.entries() (Lấy danh sách các cặp [key, value]) – O(n)
*/

/*
Array – Big-O (Độ phức tạp Big-O của Mảng)

Một mảng là một tập hợp các giá trị có thứ tự (ordered collection of values).

Insert / remove at end (Thêm / xóa ở cuối mảng) – O(1)

Insert / remove at beginning (Thêm / xóa ở đầu mảng) – O(n)

Access (Truy cập theo chỉ số/index) – O(1)

Search (Tìm kiếm phần tử) – O(n)

Push / pop (Thêm / xóa ở cuối bằng hàm có sẵn) – O(1)

Shift / unshift / concat / slice / splice (Xóa đầu / thêm đầu / nối / cắt mảng) – O(n)

forEach / map / filter / reduce (Các hàm duyệt mảng) – O(n)
*/