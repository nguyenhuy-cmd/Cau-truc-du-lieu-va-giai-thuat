/*
- Bảng băm (Hash Table)
Một bảng băm, còn được gọi là bản đồ băm (hash map), là một cấu trúc dữ liệu được dùng để lưu trữ các cặp khóa–giá trị (key–value).
Với một khóa (key) cho trước, bạn có thể liên kết một giá trị (value) với khóa đó để tra cứu rất nhanh.
Object của JavaScript là một cách cài đặt đặc biệt của cấu trúc dữ liệu bảng băm. Tuy nhiên, lớp Object có sẵn các khóa riêng của nó. Các khóa bạn nhập vào có thể bị xung đột và ghi đè lên các thuộc tính mặc định được kế thừa.
Map (được giới thiệu vào năm 2015) cũng cho phép bạn lưu trữ các cặp khóa–giá trị.
Tự viết cách cài đặt bảng băm là một câu hỏi phỏng vấn JavaScript rất phổ biến.
*/
/*
- Bảng băm (tiếp theo)
Chúng ta lưu trữ các cặp khóa–giá trị (key–value) trong một mảng có kích thước cố định.
Mảng sử dụng chỉ số (index) dạng số.
Làm thế nào để chúng ta chuyển từ việc dùng một chuỗi (string) làm chỉ số sang dùng một số làm chỉ số?
Một hàm băm (hashing function) nhận vào khóa dạng chuỗi, chuyển đổi nó thành mã băm 
(hash code) theo một logic xác định rồi ánh xạ nó thành một chỉ số dạng số nằm trong giới hạn kích thước của mảng.

Sử dụng chỉ số đó để lưu trữ giá trị (value).
Cùng một hàm băm đó sẽ được dùng lại để truy xuất giá trị khi biết khóa.

Set để lưu trữ một cặp khóa–giá trị.
Get để lấy ra giá trị dựa vào khóa của nó.
Remove để xóa một cặp khóa–giá trị.
*/
/*
- Ứng dụng của bảng băm (Hash Table Usage)
Bảng băm thường được sử dụng ở những nơi cần tra cứu và chèn dữ liệu với thời gian không đổi ($O(1)$).
Đánh chỉ mục cơ sở dữ liệu (Database indexing): giúp tìm bản ghi nhanh theo khóa.
Bộ nhớ đệm (Caches): lưu dữ liệu tạm để truy cập nhanh (ví dụ cache kết quả truy vấn hoặc session trong backend Node.js).
*/