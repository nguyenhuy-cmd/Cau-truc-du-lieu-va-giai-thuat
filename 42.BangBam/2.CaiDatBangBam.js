// Cài đặt bảng băm
/*
Set: lưu trữ một cặp khóa–giá trị (key–value).
Get: lấy ra giá trị tương ứng với khóa đã cho.
Remove: xóa một cặp khóa–giá trị.
Hashing function: hàm băm chuyển khóa dạng chuỗi (string) thành chỉ số dạng số
*/
class HashTable {
    constructor(size) {
        this.table = new Array(size);
        this.size = size;
    }
    hash(key) {
        let total = 0;
        for (let i = 0; i < key.length; i++) {
            total += key.charCodeAt(i)// hương thức của chuỗi

        }
        return total % this.size
    }
    set(key, value) {
        const index = this.hash(key);
        this.table[index] = value
    }

    get(key, value) {
        const index = this.hash(key);
        return this.table[index]
    }

    Remove(key) {
        const index = this.hash(key);
        this.table[index] = undefined;
    }

    display() {
        for (let i = 0; i < this.table.length; i++) {
            if (this.table[i]) {
                console.log(i, this.table[i]);
            }
        }
    }
}

const table = new HashTable(50);

table.set("name", "Bruce");
table.set("age", 25);
table.display();

console.log(table.get("name"));

table.set("name", "Huy");
table.display();
