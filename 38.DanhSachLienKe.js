// Danh sách liên kết
/*
- Danh sách liên kết (Linked List)
+Danh sách liên kết là một cấu trúc dữ liệu tuyến tính bao gồm một chuỗi các nút (node) được kết nối với nhau.
+Mỗi nút bao gồm một giá trị dữ liệu và một con trỏ (pointer) trỏ tới nút tiếp theo.
+Các phần tử trong danh sách có thể dễ dàng được chèn hoặc xóa mà không cần cấp phát lại hay sắp xếp lại toàn bộ cấu trúc.
+Không thể truy cập ngẫu nhiên các phần tử, và việc truy cập một phần tử có độ phức tạp thời gian tuyến tính ($O(n)$).
+Cấu trúc dữ liệu danh sách liên kết hỗ trợ ba thao tác chính:
Insertion (Chèn): thêm một phần tử vào đầu, cuối hoặc tại một vị trí (index) cho trước trong danh sách.
Deletion (Xóa): xóa một phần tử dựa vào vị trí (index) hoặc giá trị của nó.
Search (Tìm kiếm): tìm một phần tử dựa vào giá trị của nó. 
*/
/*
- Ứng dụng của Danh sách liên kết (Linked List Usage)
Mọi ứng dụng của cả Stack (ngăn xếp) và Queue (hàng đợi) đều có thể là ứng dụng của danh sách liên kết.
Trình xem ảnh (image viewer — chuyển qua lại ảnh trước/sau như danh sách liên kết đôi).
*/

//==========================================
//Lớp Danh Sách Liên Kết
class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}
class LinkedList {
    constructor() {
        this.head = null;
        this.taik = null;
        this.size = 0;
    }
    isEmpty() {
        return this.size === 0;
    }
    getSize() {
        return this.size
    }

    // Thêm vào đầu danh sách liên kết
    // O(1)
    prepend(value) {
        const node = new Node(value);
        if (this.isEmpty()) {
            this.head = node
        } else {
            node.next = this.head;
            this.head = node
        }
        this.size++;
    }

    // In danh sách liên kết
    print() {
        if (this.isEmpty()) {
            console.log(`Danh sách hiện đang trống`);
        } else {
            let cur = this.head;
            let listValue = '';
            while (cur) {
                listValue += `${cur.value} `;
                cur = cur.next
            }
            console.log(listValue);
        }

    }

    // Thêm vào danh sách liên kết
    // O(n  )
    append(value) {
        const node = new Node(value);
        if (this.isEmpty()) {
            this.head = node
        } else {
            let prev = this.head;
            while (prev.next) {
                prev = prev.next
            }
            prev.next = node
        }
        this.size++;

    }

    insert(value, index) {
        if (index < 0 || index > this.size) {
            return
        }
        if (index === 0) {
            this.prepend(value)
        } else {
            const node = new Node(value)
            let prev = this.head;
            for (let i = 0; i < index - 1; i++) {
                prev = prev.next;
            }
            node.next = prev.next;
            prev.next = node;
            this.size++;
        }
    }

    // Xóa phần tử trong danh sách liên kết
    remove(index) {
        if (index < 0 || index >= this.size) {
            return null;
        }

        let removedNode;
        if (index === 0) {
            removedNode = this.head
            this.head = this.head.next
        } else {
            let prev = this.head;
            for (let i = 0; i < index - 1; i++) {
                prev = prev.next;
            }
            removedNode = prev.next
            prev.next = removedNode.next;
        }
        this.size--

        return removedNode.value;


    }

    // Xóa Giá Trị Trong Danh Sách Liên Kết
    removeValue(value) {
        if (this.isEmpty()) {
            return null
        }
        if (this.head.value === value) {
            this.head = this.head.next;
            this.size--;
            return value;
        } else {
            let prev = this.head;
            while (prev.next && prev.next.value !== value) {
                prev = prev.next;
            }
            if (prev.next) {
                const removedNode = prev.next;
                prev.next = removedNode.next;
                this.size--;
                return value;
            }
            return null;
        }
    }

    // Tìm kiếm trong danh sách liên kết
    search(value) {
        if (this.isEmpty()) {
            return -1;
        }
        let i = 0;
        let cur = this.head;
        while (cur) {
            if (cur.value === value) {
                return i;
            }
            cur = cur.next;
            i++;
        }
        return -1;
    }

    // Đảo ngược danh sách liên kết 
    reverse() {
        let prev = null;
        let curr = this.head;
        while (curr) {
            let next = curr.next;
            curr.next = prev;
            prev = curr;
            curr = next
         }
         this.head = prev;
    }

    
}

const list = new LinkedList();
console.log(`Danh sách trống ${list.isEmpty()}`);
console.log(`Kích thước là ${list.getSize()}`);
list.print();

list.insert(10, 0)
list.print();
list.insert(20, 0)
list.print();
list.insert(30, 0)
list.print();
list.insert(50, 2)
list.print();

console.log(list.remove(10)); // null (index ngoài phạm vi)
list.print();
console.log(list.remove(0));  // 30 (xóa phần tử đầu)
list.print();
console.log(list.remove(1));  // 50 (xóa phần tử ở vị trí 1)
list.print();
console.log(list.remove(1));  // 10 (xóa phần tử cuối hiện tại)
list.print();

console.log(list.removeValue(40));
list.print();

console.log(list.removeValue(20));
list.print();

console.log(list.removeValue(60));
list.print();

console.log(list.getSize());

console.log(list.search((20)));

list.reverse();
list.print()