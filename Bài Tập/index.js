let username = "admin";
let password = "12345";
let attempts = 0;
let loggedIn = false;

while (attempts < 3) {
    let u = prompt("Nhập tài khoản:");
    let p = prompt("Nhập mật khẩu:");
    if (u === username && p === password) {
        loggedIn = true;
        break;
    } else {
        attempts++;
        if (attempts === 3) {
            alert("Tài khoản đã bị khóa");
        } else {
            alert("Sai thông tin, còn " + (3 - attempts) + " lần");
        }
    }
}

if (loggedIn) {
    let libraries = ["Toán", "Văn", "Anh"];
    let choice;

    do {
        choice = prompt(
            "1. Nhập thêm lô sách mới\n" +
            "2. Hiển thị danh sách sách\n" +
            "3. Tìm kiếm sách\n" +
            "4. Cập nhật tên sách\n" +
            "5. Đảo ngược thứ tự kệ sách\n" +
            "6. Nhập kho từ nguồn khác\n" +
            "7. Thoát chương trình"
        );

        switch (choice) {
            case "1":
                let input = prompt("Nhập tên sách, phân cách bằng dấu phẩy:");
                let newBooks = input.split(",").map(b => b.trim()).filter(b => b !== "");
                libraries.push(...newBooks);
                console.log("Đã thêm " + newBooks.length + " sách");
                break;

            case "2":
                libraries.forEach((book, index) => {
                    console.log((index + 1) + ". " + book);
                });
                break;

            case "3":
                let search = prompt("Nhập tên sách cần tìm:");
                let idx = libraries.indexOf(search);
                if (idx !== -1) {
                    console.log("Sách " + search + " được tìm thấy tại vị trí " + idx);
                } else {
                    console.log("Không tìm thấy");
                }
                break;

            case "4":
                let oldName = prompt("Nhập tên sách cần sửa:");
                let pos = libraries.indexOf(oldName);
                if (pos !== -1) {
                    let newName = prompt("Nhập tên mới:");
                    libraries[pos] = newName;
                    console.log("Cập nhật thành công");
                } else {
                    console.log("Sách không tồn tại");
                }
                break;

            case "5":
                libraries.reverse();
                libraries.forEach((book, index) => {
                    console.log(index + ": " + book);
                });
                break;

            case "6":
                let otherBranch = ["Sách Kỹ Năng", "Truyện Tranh"];
                libraries = libraries.concat(otherBranch);
                console.log("Đã gộp kho sách thành công");
                break;

            case "7":
                console.log("Hẹn gặp lại!");
                break;

            default:
                console.log("Lựa chọn không hợp lệ");
        }
    } while (choice !== "7");
}
