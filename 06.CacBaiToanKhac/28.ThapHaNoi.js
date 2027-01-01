// Bài tháp Hà Nội
function thapHaNoi(n, cotDau, cotTrungGian, cotDich){
    if( n <= 0 ) return;;
    if(n === 1){
        console.log(`Di chuyển ${cotDau} sang ${cotDich}`);
        return;
    }

    thapHaNoi(n - 1, cotDau, cotDich, cotTrungGian);
    console.log(`Chuyển đĩa ${n} từ ${cotDau} sang ${cotDich}`);
    
    thapHaNoi(n - 1, cotTrungGian, cotDau, cotDich)
}
console.log("--- Test n = 0 ---");
thapHaNoi(0, "A", "B", "C"); // Không in bước nào

console.log("--- Test n = 1 ---");
thapHaNoi(1, "A", "B", "C"); // 1 bước

console.log("--- Test n = 2 ---");
thapHaNoi(2, "A", "B", "C"); // 3 bước

console.log("--- Test n = 3 ---");
thapHaNoi(3, "A", "B", "C"); // 7 bước

// O( )