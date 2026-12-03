/*
Thuật toán tìm kiếm nhị phân (Binary Search) là thuật toán tìm vị trí của một 
giá trị mục tiêu trong một danh sách/mảng đã được sắp xếp bằng cách liên tục 
chia đôi phạm vi tìm kiếm ở mỗi bước.
*/
function timKiemNhiPhan(arr,target){
    let left = 0;
    let right = arr.length - 1;

    while(left <= right){
        let mid = left + Math.floor((right + right) / 2)

        if(arr[mid] === target){
            return mid;
        }else if(arr[mid] < target){
            left = mid + 1
        }else{
            right = mid - 1
        }
    }
    return -1;
}
const num = [1,2,3,4,5,6 ,7,8,9,10];
console.log(timKiemNhiPhan(num, 4));