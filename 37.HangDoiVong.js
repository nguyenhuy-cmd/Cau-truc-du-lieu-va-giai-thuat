// Hàng đợi vòng: 
/*
Kích thước của hàng đợi là cố định và một khối bộ nhớ duy nhất được sử dụng như thể phần tử đầu tiên được nối với phần tử cuối cùng.
Còn được gọi là bộ đệm vòng (circular buffer) hoặc ring buffer và hoạt động theo nguyên tắc FIFO (Vào trước – Ra trước).
Hàng đợi vòng sẽ tái sử dụng ô trống được tạo ra trong quá trình thực hiện thao tác dequeue.
Khi làm việc với các hàng đợi có kích thước tối đa cố định, hàng đợi vòng là một lựa chọn triển khai rất tốt
Cấu trúc dữ liệu Hàng đợi vòng (Circular Queue) hỗ trợ hai thao tác chính:
Enqueue: thêm một phần tử vào cuối/đuôi (rear/tail) của tập hợp.
Dequeue: xóa/lấy ra một phần tử ở đầu (front/head) của tập hợp.
*/
/*
- Ứng dụng của Hàng đợi vòng (Circular Queue Usage)
Đồng hồ (quay vòng theo chu kỳ giờ/phút/giây)
Luồng dữ liệu / dữ liệu phát trực tuyến (streaming data — bộ đệm nhận/xử lý liên tục)
Đèn giao thông (luân chuyển theo chu kỳ tín hiệu)
*/
/*
- Triển khai Hàng đợi vòng (Circular Queue Implementation)
enqueue(element) – thêm một phần tử vào hàng đợi
dequeue() – xóa/lấy ra phần tử cũ nhất (vào trước nhất) khỏi hàng đợi
isFull() – kiểm tra xem hàng đợi đã đầy chưa
isEmpty() – kiểm tra xem hàng đợi có rỗng không
peek() – lấy giá trị của phần tử ở đầu hàng đợi mà không xóa nó
size() – lấy số lượng phần tử trong hàng đợi
print() – hiển thị/trực quan hóa các phần tử trong hàng đợi
*/
// Triển khai Hàng đợi vòng (Circular Queue) với kích thước cố định
class Queue {
    constructor(capacity) {
        // Tạo mảng có kích thước cố định bằng capacity
        this.items = new Array(capacity)
        // Sức chứa tối đa của hàng đợi
        this.capacity = capacity
        // Số lượng phần tử hiện có trong hàng đợi
        this.currentLength = 0
        // Con trỏ vị trí cuối hàng đợi (nơi thêm phần tử)
        this.rear = 0
        // Con trỏ vị trí đầu hàng đợi (nơi lấy phần tử)
        this.front = 0
    }

    // Kiểm tra hàng đợi đã đầy chưa
    isFull() {
        return this.currentLength === this.capacity;
    }

    // Kiểm tra hàng đợi có rỗng hay không
    isEmpty() {
        return this.currentLength === 0;
    }

    // Thêm một phần tử vào cuối hàng đợi vòng
    enqueue(element) {
        if (!this.isFull()) {
            // Tăng rear theo vòng tròn bằng phép chia lấy dư (%)
            this.rear = (this.rear + 1) % this.capacity
            this.items[this.rear] = element;
            // Tăng số lượng phần tử hiện tại lên 1
            this.currentLength += 1;
            // Nếu trước đó hàng đợi rỗng (front = -1), cập nhật front trỏ tới phần tử đầu tiên
            if (this.front === -1) {
                this.front = this.rear
            }
        }
    }

    // Lấy và xóa phần tử ở đầu hàng đợi vòng
    dequeue() {
        if (this.isEmpty) {
            return null;
        }
        // Lưu lại giá trị phần tử ở đầu hàng đợi
        const item = this.items[this.front]
        // Xóa phần tử tại vị trí front (gán về null để giải phóng ô nhớ)
        this.items[this.front] = null;
        // Dịch con trỏ front tiến lên theo vòng tròn
        this.front = (this.front + 1) % this.capacity;
        // Giảm số lượng phần tử hiện tại đi 1
        this.currentLength -= 1;
        // Nếu sau khi lấy ra mà hàng đợi rỗng, đặt lại front và rear về -1
        if (this.isEmpty()) {
            this.front = -1;
            this.rear = -1;
        }
        return item
    }

    // Xem giá trị phần tử ở đầu hàng đợi mà không xóa
    peek() {
        if (!this.isEmpty()) {
            return this.items[this.front]
        }
        return null;
    }

    // In các phần tử từ front đến rear theo thứ tự vòng tròn
    print(){
        if(this.isEmpty()){
            console.log(`Hàng đợi đang rỗng`);
        }else{
            let i;
            let str = "";
            // Duyệt từ front đến trước rear theo vòng tròn
            for(i = this.front; i !== this.rear; i = (i + 1) % this.capacity){
                str += this.items[i] + " ";
            }
            // Nối thêm phần tử cuối cùng tại vị trí rear
            str += this.items[i];
            console.log(str);
            
        }
    }
}

// Khởi tạo hàng đợi vòng sức chứa 5 và kiểm tra các thao tác

const queue = new CircularQueue(5);
console.log(queue.isEmpty()); // true

queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);
queue.enqueue(40);
queue.enqueue(50);

console.log(queue.isFull()); // true
queue.print(); // [10, 20, 30, 40, 50]

console.log(queue.dequeue()); // 10 (lấy phần tử đầu ra, mở lại 1 ô trống)
console.log(queue.peek()); // 20 (phần tử đầu mới sau khi dequeue)
queue.print(); // [20, 30, 40, 50]

queue.enqueue(60); // vòng lại ô trống đầu mảng để ghi 60
queue.print(); // [20, 30, 40, 50, 60]