// Đề bài: Cho hai tập hợp hữu hạn không rỗng, hãy tìm tích Descartes(ghép mọi cặp có thể" giữa 2 nhóm, 
// lấy 1 món ở nhóm trước và 1 món ở nhóm sau.x) của chúng.
function tichDescartes(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b)) {
        return null
    }
    if (a.length === 0 || b.length === 0) {
        return [];
    }

    let ketQua = [];

    for(let i = 0; i <= a.length - 1;  i++){
        let ptuA = a[i];
        for(let j = 0; j<= b.length - 1; j++){
            let ptuB = b[j];
            const capGiaTri = [ptuA, ptuB];
            ketQua.push(capGiaTri);
        }
    }
    return ketQua;
}
console.log("A x B:", tichDescartes([1, 2], [3, 4]));
console.log("C x D:", tichDescartes([1, 2], [3, 4, 5]));
console.log("Mảng rỗng:", tichDescartes([], [3, 4]));
console.log("Sai kiểu:", tichDescartes(null, [3, 4]));
console.log("Chuỗi:", tichDescartes(["Áo trắng", "Áo đen"], ["Jean"]));
// Big - O  = O(mn)