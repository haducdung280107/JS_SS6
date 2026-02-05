let arr = [];
for (let i = 0; i < 10; i++) {
    let value = prompt("Nhập số nguyên thứ " + (i + 1) + ":");
    if (value === null || value === "") {
        break;
    }
    arr.push(value);
}
let result = [];
for (let i = 0; i < arr.length; i++) {
    if (isInteger(arr[i]) && arr[i] >= 10) {
        result.push(arr[i]);
    }
}
if (result.length > 0) {
    console.log(result.join(" "));
} else {
    console.log("Không có số nào lớn hơn 10");
}
