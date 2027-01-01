// Hàng đợi danh sách liên kết
const LinkedList = require('./linked-list');
class LinkedListQueue{
    constructor(){
        this.list = new LinkedList();
    }

    enqueue(value){
        return this.list.append(value);
    }
    dequeue(){
        return this.list.removeFront();
    }
    peek(){
        return this.list.head ? this.list.head.value : null;
    }
    isEmpty(){
        return this.list.isEmpty()
    }
    getSize(){
        return this.list.getSize()
    }
    print(){ 
         return this.list.print()
    }
}

const queue = new LinkedListQueue();
console.log(queue.isEmpty()); // true

queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);
console.log(queue.getSize()); // 3
queue.print(); // 10 20 30

console.log(queue.dequeue()); // 10
queue.print(); // 20 30

console.log(queue.peek()); // 20
