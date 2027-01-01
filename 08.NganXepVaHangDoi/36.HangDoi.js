// Tổng quan về hàng đợi: một tập hợp các phần tử tuần tự, hoạt động theo nguyên tắc Vào trước – Ra trước (FIFO).
/*
Phần tử được chèn vào hàng đợi đầu tiên sẽ là phần tử đầu tiên được lấy ra.
Ví dụ như một hàng người xếp hàng: mọi người đi vào hàng ở một đầu (đuôi/cuối hàng — rear/tail) và rời khỏi hàng ở đầu kia (đầu hàng — front/head).
Queue là một kiểu dữ liệu trừu tượng (ADT). Nó được định nghĩa bởi hành vi của nó chứ không phải là một mô hình toán học.
Cấu trúc dữ liệu Queue hỗ trợ hai thao tác chính:
Enqueue: thêm một phần tử vào cuối/đuôi (rear/tail) của tập hợp.
Dequeue: xóa/lấy ra một phần tử ở đầu (front/head) của tập hợp.
*/
/*
- Ứng dụng của Queue (Hàng đợi)
Máy in (xử lý lần lượt các lệnh in theo thứ tự gửi)
Lập lịch tác vụ CPU (CPU task scheduling)
Hàng đợi callback (Callback queue) trong môi trường chạy JavaScript
*/
/*
- Triển khai Hàng đợi (Queue Implementation)
enqueue(element) – thêm một phần tử vào hàng đợi
dequeue() – xóa/lấy ra phần tử cũ nhất (vào trước nhất) khỏi hàng đợi
peek() – lấy giá trị của phần tử ở đầu hàng đợi mà không xóa (dòng này bị cắt cụt ở cuối ảnh: "without re...")
isEmpty() – kiểm tra xem hàng đợi có rỗng hay không
size() – lấy số lượng phần tử trong hàng đợi
print() – hiển thị/trực quan hóa các phần tử trong hàng đợi
*/
class Queue {
    constructor() {

        // Khởi tạo mảng lưu các phần tử của hàng đợi
        this.items = [];
    }

    // Thêm 1 phần tử vào cuối hàng đợi
    enqueue(element) {
        this.items.push(element)
    }

    // Lấy và xóa 1 phần tử ở đầu hàng đợi (FIFO)
    dequeue(element) {
        return this.items.shift(element)
    }

    // Kiểm tra hàng đợi có rỗng hay không
    isEmpty() {
        return this.items.length === 0
    }

    //Xem giá trị phần tử ở đầu hàng đợi mà không xóa
    peek() {
        if (!this.isEmpty()) {
            return this.items[0]
        }
        return null;
    }

    // Trả về số lượng phần tử hiện có trong hàng đợi
    size() {
        return this.items.length
    }

    // In các phần tử trong hàng đợi ra console dạng chuỗi
    print() {
        console.log(this.items.toString());

    }
}

const queue = new Queue();
console.log(queue.isEmpty());

queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);
console.log(queue.size());
queue.print();
console.log(queue.dequeue());
console.log(queue.peek());

//========================================
// Triển khai Hàng đợi Tối ưu (dùng object để thao tác O(1))
class Queue2{
    constructor(){
        // Khởi tạo đối tượng lưu trữ các phần tử theo cặp key-value
        this.items = {};
        // Con trỏ đánh dấu vị trí cuối hàng đợi (nơi thêm phần tử mới)
        this.rear = 0;
        // Con trỏ đánh dấu vị trí đầu hàng đợi (nơi lấy phần tử ra)
        this.front = 0;  
    }

    // Thêm một phần tử vào cuối hàng đợi (O(1))
    enqueue(element){
        this.items[this.rear] = element;
        // Tăng chỉ số rear lên 1 sau khi thêm
        this.rear++; 
    }

    // Lấy và xóa phần tử ở đầu hàng đợi (O(1))
    dequeue(element){
        // Lưu lại giá trị phần tử ở đầu hàng đợi
        const item = this.items[this.front]
        // Xóa phần tử đó khỏi object
        delete this.items[this.front]
        // Dịch con trỏ front lên 1 để trỏ tới phần tử tiếp theo
        this.front++;
        return item
    }

    // Kiểm tra hàng đợi có rỗng hay không
    isEmpty(){
        return this.rear - this.front === 0;
    }

    // Xem giá trị phần tử ở đầu hàng đợi mà không xóa
    peek(){
        return this.items[this.front] 
    }

    // Trả về số lượng phần tử hiện có trong hàng đợi
    size(){
        return this.rear - this.front;
    }

    // In đối tượng lưu các phần tử trong hàng đợi ra console
    print(){
        console.log(this.items);
    }
}

// Khởi tạo hàng đợi tối ưu và kiểm tra các phương thức
const queue2 = new Queue2
console.log(queue2.isEmpty()); // true

queue2.enqueue(10);
queue2.enqueue(20);
queue2.enqueue(30);
console.log(queue2.size()); // 3
queue2.print(); // { '0': 10, '1': 20, '2': 30 }
console.log(queue2.dequeue()); // 10
console.log(queue2.peek()); // 20