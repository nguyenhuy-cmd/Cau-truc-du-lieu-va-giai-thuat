// Lớp câu tìm kiếm
// Trực quan hóa cây nhị phân tìm kiếm (Binary Search Tree Visualization)
class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

class CayTimKiemNhiPhan {
    constructor() {
        this.root = null;
    }
    isEmpty() {
        return this.root === null;
    }
    insert(value) {
        const newNode = new Node(value);
        if (this.isEmpty()) {
            this.root = newNode;
        } else {
            this.insertNode(this.root, newNode)
        }
    }
    insertNode(root, newNode) {
        if (newNode.value < root.value) {
            if (root.left === null) {
                root.left = newNode;
            } else {
                this.insertNode(root.left, newNode)
            }
        } else {
            if (root.right === null) {
                root.right = newNode;
            } else {
                this.insertNode(root.right, newNode);
            }
        }
    }
    search(root, value) {
        if (!root) {
            return false;
        } else {
            if (root.value === value) {
                return true;
            } else if (value < root.value) {
                return this.search(root.left, value)
            } else {
                return this.search(root.right, value)
            }
        }

    }

    // Tìm kiếm theo chiều sâu trên cây nhị phân
    preOrder(root) {
        if (root) {
            console.log(root.value);
            this.preOrder(root.left)
            this.preOrder(root.right);
        }
    }

    /*
    - Duyệt trung thứ tự (Inorder Traversal)
    Thăm cây con bên trái.
    Đọc dữ liệu của nút (node hiện tại / gốc).
    Thăm cây con bên phải.
    */
    inOrder(root) {
        if (root) {
            this.inOrder(root.left);
            console.log(root.value);
            this.inOrder(root.right);
        }
    }

    /*
    - Duyệt hậu thứ tự (Postorder Traversal)
    Thăm cây con bên trái.
    Thăm cây con bên phải.
    Đọc dữ liệu của nút (node hiện tại / g
    */
    postOrder(root) {
        this.inOrder(root.left);
        this.inOrder(root.right);
        console.log(root.value);
    }
}

const bst = new CayTimKiemNhiPhan();
console.log(bst.isEmpty());

bst.insert(10);
bst.insert(5);
bst.insert(15);
bst.insert(3);
bst.insert(7);

console.log(bst.search(bst.root, 10));
console.log(bst.search(bst.root, 5));
console.log(bst.search(bst.root, 15));
console.log(bst.search(bst.root, 20));

bst.preOrder(bst.root)
bst.inOrder(bst.root)
bst.postOrder(bst.root)