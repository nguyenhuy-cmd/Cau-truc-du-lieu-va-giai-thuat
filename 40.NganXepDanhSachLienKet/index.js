// Ngăn xếp trong danh sách liên kết
const LinkedList = require('./linked-list');
class LinkedListStack{
    constructor(){
        this.list = new LinkedList();
    }
    push(value){
        return this.list.prepend(value);
    }

    pop(){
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

const stack = new LinkedListStack();
console.log(stack.isEmpty());

stack.push(20);
stack.push(10);
stack.push(30);
console.log(stack.getSize());
stack.print();

console.log(stack.pop());
console.log(stack.peek());