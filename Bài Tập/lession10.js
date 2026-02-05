let arr = [];
let choice;
do {
    choice =prompt(
`==================== MENU ====================
1. Nhập số phần tử và giá trị các phần tử
2. In ra các phần tử đang quản lý
3. In các phần tử chẵn, tính tổng và sắp xếp giảm dần
4. In giá trị lớn nhất, nhỏ nhất và vị trí
5. In các số nguyên tố và tính tổng
6. Nhập một số và đếm số lần xuất hiện
7. Thêm một phần tử vào vị trí chỉ định
8. Xóa một phần tử theo giá trị
9. Sắp xếp mảng tăng dần hoặc giảm dần
0. Thoát
==============================================
Lựa chọn của bạn:`);
    switch (choice) {
        case 1:
            arr = [];
            let n = prompt("Nhập số phần tử:");
            for (let i = 0; i < n; i++) {
                arr.push(prompt(`Nhập phần tử thứ ${i}:`));
            }
            break;
        case 2:
            alert(arr.join(" "));
            break;
        case 3:
            let evens = arr.filter(x => x % 2 === 0);
            let sumEven = evens.reduce((a, b) => a + b, 0);
            evens.sort((a, b) => b - a);
            alert(`Chẵn: ${evens.join(" ")}\nTổng: ${sumEven}`);
            break;
        case 4:
            let max = Math.max(...arr);
            let min = Math.min(...arr);
            alert(`Max: ${max} - Vị trí: ${arr.indexOf(max)}\nMin: ${min} - Vị trí: ${arr.indexOf(min)}`);
            break;
        case 5:
            function isPrime(x) {
                if (x < 2) return false;
                for (let i = 2; i <= Math.sqrt(x); i++) {
                    if (x % i === 0) {
                        return false;
                    }
                }
                return true;
            }
            let primes = arr.filter(isPrime);
            let sumPrime = primes.reduce((a, b) => a + b, 0);
            alert(`Nguyên tố: ${primes.join(" ")}\nTổng: ${sumPrime}`);
            break;
        case 6:
            let num = prompt("Nhập số cần đếm:");
            let count = arr.filter(x => x === num).length;
            alert(`Số lần xuất hiện: ${count}`);
            break;
        case 7:
            let value = prompt("Nhập giá trị cần thêm:");
            let pos = prompt("Nhập vị trí cần thêm:");
            if (pos >= 0 && pos <= arr.length) {
                arr.splice(pos, 0, value);
            }
            break;
        case 8:
            let del = prompt("Nhập giá trị cần xóa:");
            arr = arr.filter(x => x !== del);
            break;
        case 9:
            let type = prompt("1. Tăng dần\n2. Giảm dần");
            if (type === 1) {
                arr.sort((a, b) => a - b);
            }
            if (type === 2) {
                arr.sort((a, b) => b - a);
            }
            break;
        case 0:
            break;
        default:
            alert("Lựa chọn không hợp lệ");
    }
} while (choice !== 0);
