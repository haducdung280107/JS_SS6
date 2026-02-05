let arr = [];
let choice;
do {
    choice = parseInt(prompt(`
        ================ MENU =================
        1. Nhập số phần tử và giá trị các phần tử
        2. In ra giá trị các phần tử đang quản lý
        3. In ra các phần tử chẵn và tính tổng
        4. In ra giá trị lớn nhất và nhỏ nhất
        5. In ra các số nguyên tố và tính tổng
        6. Thống kê số lần xuất hiện của một số
        7. Thêm một phần tử vào vị trí chỉ định
        8. Thoát
        Lựa chọn của bạn:
    `));

    switch (choice) {
        case 1:
            let n =prompt("Nhập số lượng phần tử:");
            arr = [];
            for (let i = 0; i < n; i++) {
                arr.push(prompt(`Nhập phần tử thứ ${i + 1}:`));
            }
            break;
        case 2:
            console.log("Mảng hiện tại:", arr.join(", "));
            alert("Mảng hiện tại: " + arr.join(", "));
            break;
        case 3:
            let evens = arr.filter(num => num % 2 === 0);
            let sumEven = evens.reduce((a, b) => a + b, 0);
            alert(`Các số chẵn: ${evens.join(", ")}\nTổng: ${sumEven}`);
            break;
        case 4:
            if (arr.length === 0) {
                alert("Mảng trống");
            } else {
                let max = Math.max(...arr);
                let min = Math.min(...arr);
                alert(`Max: ${max}, Min: ${min}`);
            }
            break;
        case 5:
            const isPrime = num => {
                if (num < 2) {
                    return false;
                }
                for (let i = 2; i <= Math.sqrt(num); i++) {
                    if (num % i === 0) {
                        return false;
                    }
                }
                return true;
            };
            let primes = arr.filter(isPrime);
            let sumPrime = primes.reduce((a, b) => a + b, 0);
            alert(`Các số nguyên tố: ${primes.join(", ")}\nTổng: ${sumPrime}`);
            break;
        case 6:
            let x = prompt("Nhập số cần thống kê:");
            let count = arr.filter(num => num === x).length;
            alert(`Số ${x} xuất hiện ${count} lần`);
            break;

        case 7:
            let val = prompt("Nhập giá trị cần thêm:");
            let pos = prompt("Nhập vị trí (index) cần thêm:");
            arr.splice(pos, 0, val);
            alert("Đã thêm thành công");
            break;

        case 8:
            alert("Tạm biệt!");
            break;

        default:
            alert("Lựa chọn không hợp lệ!");
    }
} while (choice !== 8);